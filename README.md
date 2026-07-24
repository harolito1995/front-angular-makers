# Loan Management System

## Descripción

Aplicación desarrollada como prueba técnica utilizando Spring Boot y Angular.

El proyecto implementa una arquitectura basada en buenas prácticas, separando la lógica de negocio de la infraestructura mediante Arquitectura Hexagonal en el backend y una estructura modular en el frontend.

---

## Tecnologías utilizadas

### Backend

- Java 21
- Spring Boot 3
- Spring Security
- Spring Data JPA
- H2 Database
- JWT
- Gradle

### Frontend

- Angular 20
- Standalone Components
- Reactive Forms
- Signals
- SCSS
- HttpClient

---

## Arquitectura

### Backend

El backend fue desarrollado siguiendo una Arquitectura Hexagonal compuesta por:

- Domain
- Application
- Infrastructure
- Adapters
- Ports
- Services

Esta estructura permite desacoplar la lógica de negocio de la implementación tecnológica.

### Frontend

El frontend se organizó por funcionalidades:

```
src/app

core
 ├── models
 ├── services
 ├── guards
 └── interceptors

features
 ├── login
 └── loans
      ├── loan-form
      └── loan-list
```

---

## Funcionalidades implementadas

- Inicio de sesión
- Gestión de préstamos
- Arquitectura Hexagonal
- Servicios REST
- Formularios Reactivos
- Componentes Standalone
- Consumo de API mediante HttpClient
- Estilos con SCSS
- Navegación mediante Angular Router

---

## Funcionalidades parcialmente implementadas

Debido al tiempo disponible durante la prueba técnica quedaron parcialmente implementados los siguientes puntos:

- Integración completa de JWT en el frontend mediante Http Interceptor.
- Guards para protección de rutas.
- Configuración final de CORS entre Angular y Spring Boot.
- Gestión completa de roles (USER / ADMIN).

La estructura del proyecto fue preparada para incorporar estas funcionalidades fácilmente.

---

## Ejecución

### Backend

```bash
./gradlew bootRun
```

Servidor:

```
http://localhost:8080
```

---

### Frontend

```bash
npm install

ng serve
```

## Autor

Desarrollado por:

**Harol Ardila**