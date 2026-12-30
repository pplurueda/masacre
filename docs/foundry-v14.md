# Compatibilidad con Foundry VTT 14

El sistema requiere Foundry VTT 14. Las ocho hojas usan ApplicationV2
(`ActorSheetV2` e `ItemSheetV2`). Las hojas clásicas de `foundry.appv1` están
obsoletas desde v13 y ya no se utilizan.

## Cambios de API

- Registro de fichas mediante `foundry.applications.apps.DocumentSheetConfig`,
  sustituyendo las fichas base V2 de Foundry y marcando las del sistema como
  predeterminadas para sus tipos.
- Acceso a utilidades, plantillas, documentos y dados por sus espacios de nombres.
- Contextos de ficha en `_prepareContext` y botones conectados con `data-action`.
- Texto enriquecido con el elemento `<prose-mirror>` y campos HTML declarados en `system.json`.
- Mensajes con `style: CONST.CHAT_MESSAGE_STYLES.OTHER` y tiradas en `rolls: [roll]`.
  El emisor se obtiene con `ChatMessage.getSpeaker({ actor })`.
- Preparación síncrona de todos los valores máximos de las armas.

El único dato nuevo es `system.used`, los usos gastados de equipo y recursos.
No se renombran campos ni se reescriben los compendios.

## Comprobaciones automáticas

Con Node.js 22 o posterior y las dependencias del proyecto instaladas:

```bash
node --test tests/foundry-v14.test.mjs
```

Estas pruebas utilizan dobles de las API de Foundry; no sustituyen las pruebas
de integración en un mundo real.

## Comprobación manual en Foundry

Antes de abrir un mundo de v13 en v14, haz una copia de seguridad. Prueba primero
en una copia del mundo, sin módulos activos.

**Errores corregidos**

1. Mejora un arma de 1d10 a 2d6 y tira: la fórmula es 2d6.
2. Sin abrir ninguna hoja, añade un arma a un personaje: aparece con sus valores.
3. Suelta un rango: queda uno solo y no duplica equipo ni recursos, también con dos clientes conectados.
4. Suelta una habilidad en un alien después de abrir una hoja de personaje: sin errores en consola.
5. Pulsa dos veces seguidas «Añadir bajas»: suma una. Recarga: sigue como «Bajas añadidas».
6. Repítelo con un token no vinculado: suma en el token, no en el personaje base.
7. Una distancia con «-» no se puede pulsar.
8. Marca usos, cierra y vuelve a abrir: siguen marcados.
9. Coloca un token nuevo: la barra principal muestra `hp`.
10. En combate, tira desde la hoja y desde el rastreador, y avanza de ronda: las iniciativas se vacían. Hazlo también avanzando con la cuenta de jugador.

**Regresión**

11. Edita y conserva todos los campos de las ocho hojas, incluidos imagen y texto enriquecido.
12. Arrastra objetos desde el compendio y entre hojas, y reordena una lista.
13. Con un jugador observador: puede leer y desplegar descripciones, pero no editar.
14. Con un jugador propietario: no ve mejorar, editar ni borrar.
15. Mensajes de chat anteriores a la actualización: se leen bien y sus bajas se suman una sola vez.
16. Abre un mundo existente: ningún actor ni objeto pierde datos.

**Visual**

17. Las ocho hojas, las ocho variantes de chat, el aviso y el diálogo.
18. Tema claro y oscuro; español e inglés. Los textos largos en inglés no se cortan.
19. Recorre una hoja solo con el teclado: el foco siempre se ve.
20. Con movimiento reducido activado en el sistema, no hay animación.

## Referencias

- [API de Foundry VTT 14](https://foundryvtt.com/api/)
- [ActorSheetV2](https://foundryvtt.com/api/classes/foundry.applications.sheets.ActorSheetV2.html)
- [DocumentSheetConfig](https://foundryvtt.com/api/classes/foundry.applications.apps.DocumentSheetConfig.html)
- [Datos de ChatMessage](https://foundryvtt.com/api/interfaces/foundry.documents.types.ChatMessageData.html)
