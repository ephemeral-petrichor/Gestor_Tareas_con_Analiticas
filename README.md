# Sistema de Gestión de Reparación de Dis、tivos y Tickets

## Descripción del Proyecto
Este sistema es una aplicación multi-tecnología orientada a gestionar el flujo de recepción, reparación y seguimiento de dispositivos electrónicos. El proyecto está construido bajo una arquitectura modular y distribuida:
- **Backend Principal (Laravel + MySQL):** Maneja la base de datos, la API REST, la autenticación mediante tokens y la autorización por roles (Administrador, Técnico y Cliente).
- **Microservicio (C# / .NET):** Un servicio aislado encargado de la lógica de negocio específica para la generación de folios únicos y el cálculo de plazos de entrega.
- **Frontend (Angular):** Una interfaz de usuario moderna, reactiva y protegida por roles que consume las APIs del backend.

---

## Flujo del Proyecto y Capturas de Evidencia

A continuación se detalla el flujo completo de operación del sistema, preparado con espacios para incorporar las capturas de pantalla correspondientes:

### 1. Inicio de Sesión del Administrador y Registro de Técnicos
El administrador accede a la plataforma con sus credenciales principales para gestionar el personal autorizado del taller. Desde su panel, puede registrar nuevas cuentas para los técnicos.
- **Captura sugerida:** Pantalla del panel de administración mostrando el formulario de creación de técnicos exitoso.
*(Inserta tu captura aquí)*

### 2. Recepción de Dispositivos y Generación de Folios
El técnico recibe el equipo de un cliente en el taller. Al registrar el dispositivo en el sistema, el backend se comunica con el microservicio en C# para generar un **número de folio único** y calcular los días restantes estimados para la entrega. El técnico le entrega este folio al cliente.
- **Captura sugerida:** Panel del técnico registrando un nuevo dispositivo con sus detalles y el folio generado.
*(Inserta tu captura aquí)*

### 3. Registro e Inicio de Sesión del Cliente
El cliente ingresa por su cuenta a la plataforma web y realiza su registro de usuario de manera autónoma, accediendo posteriormente a su propio portal.
- **Captura sugerida:** Pantalla de registro o inicio de sesión del cliente.
*(Inserta tu captura aquí)*

### 4. Seguimiento de Dispositivos y Estatus
Una vez dentro de su cuenta, el cliente puede vincular el folio proporcionado por el técnico para consultar en tiempo real el estatus de la reparación, costos, avances y actualizaciones en la bitácora del dispositivo.
- **Captura sugerida:** Panel del cliente mostrando el listado de sus dispositivos vinculados y el estatus actual de la reparación.
*(Inserta tu captura aquí)*

---

## Instrucciones para Ejecutar el Proyecto (Guía de Instalación)

Si deseas clonar y poner en marcha este repositorio en tu entorno local, sigue los pasos a continuación:

### Requisitos Previos
Asegúrate de tener instalado en tu equipo:
- PHP (versión 8.2 o superior) y Composer
- Node.js y npm (para Angular)
- .NET SDK (para el microservicio en C#)
- MySQL / MariaDB (ej. XAMPP o Laragon)

---

### Paso 1: Configurar la Base de Datos
1. Crea una base de datos vacía en MySQL llamada `tickets_db`.
2. En la raíz del proyecto Laravel, configura tu archivo `.env` con las credenciales de tu conexión:
   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=tickets_db
   DB_USERNAME=root
   DB_PASSWORD=
   ```

---

### Paso 2: Levantar el Backend (Laravel)
Abre una terminal en la raíz del proyecto Laravel e instala las dependencias y ejecuta las migraciones:
```bash
composer install
php artisan key:generate
php artisan migrate:fresh --seed
```
*(El comando `--seed` creará automáticamente un usuario Administrador por defecto: `admin@tickets.com` / `password123`).*

Inicia el servidor de la API:
```bash
php artisan serve
```
*(La API estará disponible en `http://127.0.0.1:8000`)*

---

### Paso 3: Levantar el Microservicio (C# .NET)
Abre una **segunda terminal**, navega a la carpeta del microservicio y ejecútalo:
```bash
cd TicketMicroservice
dotnet run
```
*(El microservicio correrá típicamente en un puerto local como `http://localhost:5049`)*

---

### Paso 4: Levantar el Frontend (Angular)
Abre una **tercera terminal**, navega a la carpeta del frontend, instala las dependencias e inicia la aplicación:
```bash
cd ticket-frontend
npm install
ng serve
```
*(Abre tu navegador e ingresa a `http://localhost:4200`)*

