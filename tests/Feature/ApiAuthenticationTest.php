<?php

namespace Tests\Feature;

use App\Models\Archive;
use App\Models\Customer;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class ApiAuthenticationTest extends TestCase
{
    use RefreshDatabase;

    /**
     * @return array<string, array{string, string}>
     */
    public static function protectedRoutes(): array
    {
        return [
            'list customers' => ['GET', '/api/customers'],
            'create customer' => ['POST', '/api/customers'],
            'show customer' => ['GET', '/api/customers/{customer}'],
            'update customer' => ['PUT', '/api/customers/{customer}'],
            'delete customer' => ['DELETE', '/api/customers/{customer}'],
            'list archives' => ['GET', '/api/archives'],
            'delete archive' => ['DELETE', '/api/archives/{archive}'],
        ];
    }

    #[DataProvider('protectedRoutes')]
    public function test_guests_cannot_use_the_api(string $method, string $uri)
    {
        Customer::factory()->create()->delete();
        $customer = Customer::factory()->create();
        $archive = Archive::sole();

        $uri = strtr($uri, ['{customer}' => $customer->id, '{archive}' => $archive->id]);

        $this->json($method, $uri, ['name' => 'Invasor', 'email' => 'invasor@example.com'])
            ->assertUnauthorized();

        $this->assertDatabaseCount('customers', 1);
        $this->assertDatabaseHas('customers', ['id' => $customer->id, 'name' => $customer->name]);
        $this->assertModelExists($archive);
    }

    public function test_authenticated_users_can_use_the_api()
    {
        $this->actingAs(User::factory()->create());

        $id = $this->postJson('/api/customers', ['name' => 'Ana', 'email' => 'ana@example.com'])
            ->assertCreated()
            ->json('id');

        $this->getJson('/api/customers')->assertOk()->assertJsonPath('total', 1);
        $this->getJson("/api/customers/{$id}")->assertOk()->assertJsonPath('name', 'Ana');
        $this->putJson("/api/customers/{$id}", ['name' => 'Ana Maria'])->assertOk();
        $this->deleteJson("/api/customers/{$id}")->assertNoContent();

        $this->getJson('/api/archives')->assertOk()->assertJsonPath('total', 1);
        $this->deleteJson('/api/archives/'.Archive::sole()->id)->assertNoContent();
        $this->assertDatabaseEmpty('archives');
    }

    public function test_writes_require_the_csrf_token_sent_by_the_frontend()
    {
        // O Laravel ignora o CSRF quando o ambiente é "testing".
        $this->app['env'] = 'local';

        $this->actingAs(User::factory()->create());
        $customer = Customer::factory()->create();

        $token = $this->getJson('/api/customers')
            ->assertOk()
            ->getCookie('XSRF-TOKEN', false)
            ->getValue();

        $this->deleteJson("/api/customers/{$customer->id}")->assertStatus(419);
        $this->assertModelExists($customer);

        $this->deleteJson("/api/customers/{$customer->id}", [], ['X-XSRF-TOKEN' => $token])
            ->assertNoContent();
        $this->assertModelMissing($customer);
    }

    public function test_ping_stays_public()
    {
        $this->getJson('/api/ping')->assertOk();
    }
}
