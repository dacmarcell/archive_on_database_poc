<?php

namespace Tests\Feature;

use App\Models\Archive;
use App\Models\Customer;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ArchiveCustomerOnDeleteTest extends TestCase
{
    use RefreshDatabase;

    public function test_deleting_a_customer_through_the_api_archives_its_data()
    {
        $customer = Customer::factory()->create();
        $other = Customer::factory()->create();

        $this->actingAs(User::factory()->create());
        $this->deleteJson("/api/customers/{$customer->id}")->assertNoContent();

        $this->assertModelMissing($customer);
        $this->assertModelExists($other);

        $archive = Archive::sole();
        $data = json_decode($archive->data, true);

        $this->assertSame('customers', $archive->table_name);
        $this->assertSame((string) $customer->id, $archive->record_id);
        $this->assertNotNull($archive->archived_at);
        $this->assertSame($customer->id, $data['id']);
        $this->assertSame($customer->name, $data['name']);
        $this->assertSame($customer->email, $data['email']);
        $this->assertSame($customer->avatar_url, $data['avatar_url']);
    }

    public function test_a_bulk_delete_archives_every_customer()
    {
        $customers = Customer::factory()->count(3)->create();

        // Delete em massa não dispara eventos do Eloquent: só o trigger pode arquivar.
        Customer::query()->delete();

        $this->assertDatabaseEmpty('customers');
        $this->assertEqualsCanonicalizing(
            $customers->map(fn (Customer $customer) => (string) $customer->id)->all(),
            Archive::pluck('record_id')->all(),
        );
    }

    public function test_creating_and_updating_a_customer_does_not_archive_it()
    {
        $customer = Customer::factory()->create();
        $customer->update(['name' => 'Novo nome']);

        $this->assertDatabaseEmpty('archives');
    }
}
