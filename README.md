# Sistema de Gestión de Reparación de Dispositivos y Tickets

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
<br>
<br>
<img width="610" height="465" alt="Captura de pantalla 2026-08-07 110813" src="https://github.com/user-attachments/assets/7d90589a-dc60-4763-b31e-ef74deedc369" />
<img width="822" height="535" alt="Captura de pantalla 2026-08-07 110938" src="https://github.com/user-attachments/assets/20e99c57-9775-48d3-879c-881f9265ca34" />
<br>
<br>



### 2. Recepción de Dispositivos y Generación de Folios
El técnico recibe el equipo de un cliente en el taller. Al registrar el dispositivo en el sistema, el backend se comunica con el microservicio en C# para generar un **número de folio único** y calcular los días restantes estimados para la entrega. El técnico le entrega este folio al cliente.
<br>
<br>
<img width="1213" height="737" alt="Captura de pantalla 2026-08-07 113153" src="https://github.com/user-attachments/assets/6221c0e3-71ef-4a8c-9944-de5afcc0575d" />
<br>
<br>


### 3. Registro e Inicio de Sesión del Cliente
El cliente ingresa por su cuenta a la plataforma web y realiza su registro de usuario de manera autónoma, accediendo posteriormente a su propio portal.
<br>
<br>
<img width="611" height="562" alt="Captura de pantalla 2026-08-07 113444" src="https://github.com/user-attachments/assets/4be28ec4-61c2-4661-b016-05aa9bfe47ea" />
<br>
<br>


### 4. Seguimiento de Dispositivos y Estatus
Una vez dentro de su cuenta, el cliente puede vincular el folio proporcionado por el técnico para consultar en tiempo real el estatus de la reparación, costos, avances y actualizaciones en la bitácora del dispositivo.
<br>
<br>
<img width="1046" height="853" alt="Captura de pantalla 2026-08-07 113514" src="https://github.com/user-attachments/assets/3fc5d728-7b88-4a4e-a186-6df5072b67ca" />
<br>
<br>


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

