# Sebastián Brenet · Portafolio de QA y desarrollo

Soy ingeniero en Informática. Desarrollo y pruebo aplicaciones web y móviles, integro APIs y automatizo tareas con Python. En este portafolio muestro cómo traduzco requisitos de negocio en casos de prueba.

**Para explorar sin instalar dependencias**, descarga el repositorio con **Code → Download ZIP**, extrae la carpeta y abre `index.html`. Cada ficha incluye un escenario, un resultado esperado y enlaces a la implementación. Los escenarios son propuestas de validación. La suite ejecutada corresponde al módulo de encajado.

## Ocho proyectos

| Proyecto | Tecnologías | Enfoque QA | Enlaces |
| --- | --- | --- | --- |
| **Brenet SIF** | React · TypeScript · Capacitor | Valores límite | [Demo](encajado.html) · [Pruebas](encajado.test.mjs) |
| **NovaDesk** | C# · ASP.NET Core · Web API | Transiciones de estado | [Repositorio](https://github.com/SebasAndree0/servicedesk) · [Código](https://github.com/SebasAndree0/servicedesk/blob/main/backend/ServiceDesk.Api/Controllers/TicketsController.cs) |
| **Farmacia 2.0** | Angular · Ionic · Node.js · PostgreSQL | Permisos por perfil | [Repositorio](https://github.com/SebasAndree0/Farmacia-2.0) · [Código](https://github.com/SebasAndree0/Farmacia-2.0/tree/main/src/app/Guardias) |
| **IndustrialFlow-AI** | Python · FastAPI · PostgreSQL · n8n | Clasificación de pedidos | [Repositorio](https://github.com/SebasAndree0/IndustrialFlow-AI) · [Código](https://github.com/SebasAndree0/IndustrialFlow-AI/blob/main/integration/tests/test_rules.py) |
| **Oso Barber** | Next.js · TypeScript · Python | Consistencia de la agenda | [Repositorio](https://github.com/SebasAndree0/barber-booking) · [Código](https://github.com/SebasAndree0/barber-booking/blob/dev/apps/api/app/api/v1/endpoints/availability.py) |
| **Production Floor App** | React Native · Expo · TypeScript | Consistencia de registros | [Repositorio](https://github.com/SebasAndree0/production-floor-app) · [Código](https://github.com/SebasAndree0/production-floor-app/blob/main/app/reportes.tsx) |
| **Automation and Vision Toolkit** | Python · OpenCV · RT-DETR | Calidad de datos | [Repositorio](https://github.com/SebasAndree0/automation-and-vision-toolkit) · [Código](https://github.com/SebasAndree0/automation-and-vision-toolkit/tree/main/src/image-rect-mask-batch) |
| **Vulcan** | Angular · TypeScript | Presentación de resultados | [Repositorio](https://github.com/SebasAndree0/Vulcan) · [Código](https://github.com/SebasAndree0/Vulcan/blob/main/vulnscan-web/src/app/app.component.html) |

## Brenet SIF · Demostración de QA

La aplicación industrial se mantiene privada. Este ejemplo funciona sin iniciar sesión y usa datos ficticios. Abre `encajado.html` para probarlo.

![Validación de pesos en la demo de encajado](encajado.png)

| Entrada | Resultado esperado |
| --- | --- |
| `912 9,12 9.12` | Tres lecturas equivalentes que suman 27,36 kg |
| `0 32 32,01` | Una caja de 32 kg y dos rechazos |
| `9,12 0 12 40` | Dos cajas que suman 21,12 kg y dos rechazos |

Con Node.js 24, ejecuta las 13 pruebas automatizadas desde la carpeta del portafolio.

```sh
node --test encajado.test.mjs
```

Las pruebas usan el módulo TypeScript. La demo autónoma incluye las funciones correspondientes en JavaScript. No se necesitan servicios de planta, cuentas ni credenciales.
