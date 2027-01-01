<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class RegistrationTest extends TestCase
{
    use RefreshDatabase;

    public function test_public_registration_is_disabled()
    {
        $this->get('/register')->assertNotFound();

        $this->post('/register', [
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => 'password',
            'password_confirmation' => 'password',
        ])->assertNotFound();

        $this->assertGuest();
        $this->assertDatabaseEmpty('users');
    }

    public function test_a_user_created_by_the_command_can_log_in()
    {
        $this->artisan('user:create')
            ->expectsQuestion('Nome', 'Test User')
            ->expectsQuestion('E-mail', 'test@example.com')
            ->expectsQuestion('Senha', 'password')
            ->expectsQuestion('Confirme a senha', 'password')
            ->assertSuccessful();

        $this->post(route('login.store'), [
            'email' => 'test@example.com',
            'password' => 'password',
        ])->assertRedirect(route('dashboard', absolute: false));

        $this->assertAuthenticatedAs(User::sole());
    }

    public function test_the_command_rejects_invalid_data()
    {
        $this->artisan('user:create')
            ->expectsQuestion('Nome', 'Test User')
            ->expectsQuestion('E-mail', 'test@example.com')
            ->expectsQuestion('Senha', 'password')
            ->expectsQuestion('Confirme a senha', 'outra')
            ->assertFailed();

        $this->assertDatabaseEmpty('users');
    }
}
