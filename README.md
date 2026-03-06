# Maria - SaaS Ambiental

**Maria** es un MVP de una plataforma SaaS ambiental donde:

1. Un usuario desde su casa solicita la recogida de material aprovechable (cartón, latas, vidrio, etc.).
2. Un **colaborador recuperador** acepta la ruta y gestiona la recolección.
3. La app notifica a una empresa de servicios (energía, acueducto, alcantarillado) para reportar el valor recuperado.
4. Ese valor se deduce en la factura de servicios públicos y ayuda a cancelar la obligación adquirida por un kit de inicio de energía solar.

## Cómo ejecutar

Como es una app estática, puedes abrir `index.html` directamente o levantar un servidor local.

```bash
python3 -m http.server 8000
```

Luego abre: `http://localhost:8000`

## Flujo principal implementado

- **Formulario de solicitud** para hogares.
- **Panel de pendientes** para el colaborador recuperador.
- **Panel de integración** para notificación de empresa de servicios y aplicación de deducción.
- **Dashboard de impacto** con métricas clave del programa.

## Stack

- HTML
- CSS
- JavaScript (sin frameworks)
