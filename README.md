# Mini Helpdesk 
A full-stack Helpdesk web application featuring authentication with roles (User / Agent / Admin), FAQs, Ticket management, and comment threads.
Includes Sanctum authentication, server-side pagination, infinite scroll, validation and policies, and Dockerized setup.

# Installations 
> Backend (Laravel)
```
cd backend
cp .env.example .env
composer install
php artisan key:generate
php artisan migrate --seed
php artisan serve
```

> Frontend (Angular)
```
cd frontend
npm install
ng serve
```
