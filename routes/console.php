<?php

use App\Actions\Fortify\CreateNewUser;
use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Validation\ValidationException;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

// O cadastro público é desligado: contas novas só são criadas por aqui.
Artisan::command('user:create', function (CreateNewUser $creator) {
    try {
        $user = $creator->create([
            'name' => (string) $this->ask('Nome'),
            'email' => (string) $this->ask('E-mail'),
            'password' => (string) $this->secret('Senha'),
            'password_confirmation' => (string) $this->secret('Confirme a senha'),
        ]);
    } catch (ValidationException $exception) {
        foreach ($exception->validator->errors()->all() as $message) {
            $this->error($message);
        }

        return 1;
    }

    $this->info("Usuário {$user->email} criado.");

    return 0;
})->purpose('Cria um usuário com acesso ao painel');
