# 3:16 Masacre en la Galaxia para Foundry VTT

Sistema para dirigir y jugar partidas de **3:16 Masacre en la Galaxia** en [Foundry Virtual Tabletop](https://foundryvtt.com/).

Este manual está pensado para quien dirige la partida. Explica cómo se usa el sistema en Foundry, pero **no incluye las reglas del juego**: para jugar necesitas el manual de 3:16 Masacre en la Galaxia.

## Contenido

- [Requisitos e instalación](#requisitos-e-instalación)
- [Primeros pasos](#primeros-pasos)
- [Qué se puede crear](#qué-se-puede-crear)
- [El compendio](#el-compendio)
- [Crear un personaje](#crear-un-personaje)
- [La hoja de personaje](#la-hoja-de-personaje)
- [Crear un alienígena](#crear-un-alienígena)
- [Los objetos en detalle](#los-objetos-en-detalle)
- [Tiradas y chat](#tiradas-y-chat)
- [Combate e iniciativa](#combate-e-iniciativa)
- [Entre batallas, planetas y misiones](#entre-batallas-planetas-y-misiones)
- [Qué puede hacer cada usuario](#qué-puede-hacer-cada-usuario)
- [Problemas frecuentes](#problemas-frecuentes)

## Requisitos e instalación

- **Foundry VTT 14.** El sistema no funciona con otras versiones.
- La interfaz está en **español e inglés**. El contenido del compendio está solo en español.

Para instalarlo:

1. En la pantalla de configuración de Foundry, abre la pestaña de sistemas de juego y pulsa **Instalar sistema**.
2. Pega esta dirección en el campo de la URL del manifiesto:

   ```text
   https://github.com/pplurueda/masacre/releases/latest/download/system.json
   ```

3. Pulsa **Instalar** y crea un mundo nuevo con el sistema **3:16 Masacre en la Galaxia**.

Si vas a abrir un mundo creado con una versión anterior de Foundry o del sistema, haz antes una copia de seguridad.

## Primeros pasos

1. Abre el compendio **3:16 en Español**, en la pestaña de compendios. Ahí están los rangos, las armas y el resto de objetos.
2. Crea un actor de tipo **Personaje** por cada jugador y asígnale la propiedad de su actor.
3. Arrastra a cada hoja un **rango** y las **armas** que le correspondan.
4. En la configuración del token de cada personaje, activa **Vincular datos del actor**. Así el token y la hoja comparten heridas, bajas y usos. Foundry no lo activa por defecto.
5. Crea los actores de tipo **Alienígena** que vayas a necesitar.

## Qué se puede crear

### Actores

| Tipo | Para qué sirve |
| --- | --- |
| **Personaje** | Los soldados de los jugadores. |
| **Alienígena** | Las criaturas a las que se enfrentan. |

### Objetos

| Tipo | Para qué sirve | Dónde se coloca |
| --- | --- | --- |
| **Rango** | El rango militar, con su descripción, cita y responsabilidad. Al asignarlo, añade su equipo y sus recursos. | Personaje |
| **Arma** | Un arma con su valor de bajas en cada distancia. Se puede mejorar. | Personaje |
| **Equipo** | Material del soldado, con usos opcionales. | Personaje |
| **Recurso** | Recursos con un número limitado de usos. | Personaje |
| **Medalla** | Una condecoración, con sus barras. | Personaje |
| **Habilidad alienígena** | Una habilidad especial de una criatura. | Alienígena |

En la lista de tipos también aparece **Flashback**. No lo uses: no tiene hoja propia. Los flashbacks se escriben directamente en la [hoja de personaje](#flashbacks).

Para dar un objeto a un actor, arrástralo hasta su hoja desde el compendio o desde la pestaña de objetos. El actor recibe una copia propia: lo que cambies en ella no afecta al original.

Si sueltas un objeto en un tipo de actor que no le corresponde (por ejemplo, un arma en un alienígena), la hoja no lo mostrará.

## El compendio

El compendio **3:16 en Español** trae objetos listos para usar, ordenados en carpetas:

| Carpeta | Contenido |
| --- | --- |
| **Rangos** | Los nueve rangos, de Soldado a Brigadier |
| **Armas** | 14 armas |
| **Equipo** | 12 objetos |
| **Recursos** | 10 recursos |
| **Medallas** | 10 medallas |
| **Habilidades alien** | 20 habilidades especiales |

No incluye personajes ni alienígenas ya hechos.

Si quieres adaptar un objeto a tu campaña, impórtalo primero al mundo y modifica esa copia. También puedes crear objetos desde cero en la pestaña de objetos.

## Crear un personaje

1. En la pestaña de actores, crea un actor de tipo **Personaje** y ponle nombre.
2. Escribe los valores de **HC** (Habilidad de Combate) y **HFC** (Habilidad Fuera de Combate) en el centro de la hoja. El **nivel** se calcula solo a partir de ambas. Hasta que las rellenes mostrará un número negativo.
3. Escribe la **reputación**.
4. Arrastra un **rango** desde el compendio. El sistema:
   - sustituye el rango anterior, si lo había, porque cada personaje tiene solo uno;
   - cambia la imagen del personaje y la de su token por la del rango;
   - añade el equipo y los recursos del rango que el personaje aún no tenga.
5. Arrastra las **armas**. El rango no las añade.
6. Si quieres otra imagen, cámbiala ahora pulsando sobre ella. Hazlo después de asignar el rango, porque el rango la sustituye.
7. Escribe la primera **cualidad** y el primer **defecto** si ya los has decidido. Son los únicos disponibles al empezar.
8. Abre la configuración del token y activa **Vincular datos del actor**.
9. En los permisos del actor, da al jugador el nivel de **propietario**.

### Ascensos y degradaciones

Arrastra el nuevo rango a la hoja y sustituirá al anterior. Ten en cuenta que:

- El equipo y los recursos del rango anterior **no se borran**. Elimina a mano los que ya no correspondan.
- Los objetos que el personaje ya tenía no se duplican y conservan los usos gastados.
- La imagen de los tokens que ya están en una escena no cambia. Solo cambia la de los que coloques después.

## La hoja de personaje

### Datos generales

| Sección | Cómo funciona |
| --- | --- |
| **HC y HFC** | Escribe el valor en la casilla. Pulsa las siglas para tirar. |
| **Nivel** | Se calcula solo. |
| **Reputación** | Texto libre. |
| **Salud** | Tres casillas: Hecho un desastre, Tullido y Muerte. Se marcan a mano. |
| **Una vez por planeta** | Casillas para anotar si ya se han usado la Armadura MandelBrite y las Drogas de Combate. |
| **Aliens muertos** | El contador de la misión actual y el total. Se actualizan desde el chat y también se pueden editar a mano. |
| **Historial** | Misiones sobrevividas y heridas sufridas. Se anotan a mano. |
| **Rango** | Descripción, cita y responsabilidad del rango actual. |
| **Notas** | Texto libre con formato. |

### Armas, equipo, recursos y medallas

En todas las listas:

- Pulsa el **nombre** de un objeto para mostrar u ocultar su descripción.
- Pulsa el icono de **información** para enviarlo al chat.
- Pulsa el **lápiz** para editarlo o la **papelera** para eliminarlo. Solo el director de juego ve estos dos botones, y al eliminar se pide confirmación.

**Usos.** El equipo y los recursos con usos muestran una calavera por cada uso. Pulsa una calavera para marcar los usos hasta esa posición. Pulsa una ya marcada para liberarla, junto con las que tenga a su derecha.

**Armas.** Cada arma tiene un valor para C/C (cuerpo a cuerpo), CD (corta distancia) y LD (larga distancia). Pulsa el valor para hacer la tirada de bajas. Los valores `-` y `0` no se pueden tirar.

**Mejorar un arma.** El director de juego tiene un botón junto a cada distancia para subir su valor un paso, hasta el máximo del arma. Una distancia con `-` no se puede mejorar. No hay botón para deshacer una mejora: si te equivocas, elimina el arma y vuelve a arrastrarla.

### Flashbacks

La hoja tiene cinco **cualidades** y cinco **defectos**. El botón de cada uno cambia de estado al pulsarlo, en este orden:

1. **Aún no disponible**
2. **Disponible**
3. **Usado**

Después de «Usado» vuelve a «Aún no disponible». El texto solo se puede editar mientras está **Disponible**. El quinto defecto es siempre «Odio al hogar» y no se puede cambiar.

## Crear un alienígena

1. En la pestaña de actores, crea un actor de tipo **Alienígena** y ponle nombre e imagen.
2. Rellena sus valores:

   | Campo | Qué se escribe |
   | --- | --- |
   | **HA** | La Habilidad Alienígena. Pulsa las siglas para tirar. |
   | **FP** | Las Fichas de Peligro totales. |
   | **Batalla: Actual y Total** | Las Fichas de Peligro de la batalla en curso. |

3. Escribe la **descripción** de la criatura.
4. Arrastra sus **habilidades especiales** desde la carpeta «Habilidades alien» del compendio, o crea las tuyas con un objeto de tipo **Habilidad alienígena**.

Las Fichas de Peligro se llevan a mano: gastar una habilidad o causar bajas no cambia los contadores, y las fichas de la batalla no se descuentan del total.

La barra principal del token refleja las Fichas de Peligro **actuales y totales de la batalla**. Si no la ves, activa las barras en la configuración del token.

**Tokens y datos.** Por defecto, cada token de alienígena que colocas en una escena guarda sus propios datos. Si haces cambios en la hoja de un token, no afectan a los demás tokens ni al actor original. Durante la partida, abre la hoja con doble clic en el token. Si prefieres que todos compartan datos, activa **Vincular datos del actor** antes de colocarlos.

## Los objetos en detalle

Todos los objetos tienen nombre, imagen y descripción. Estos son sus campos propios:

### Rango

| Campo | Uso |
| --- | --- |
| **VR** | Valor del rango. Es informativo. |
| **Descripción, cita y responsabilidad** | Se muestran en la hoja del personaje. |
| **Equipo** | Nombres del equipo que añade, separados por `#`. |
| **Recursos** | Nombres de los recursos que añade, separados por `#`. |

Por ejemplo, en **Equipo**:

```text
Cuchillo#Medipack#Bengalas
```

El sistema busca cada nombre primero entre los objetos del mundo y después en los compendios. Para que lo encuentre:

- El nombre debe coincidir, incluidas las tildes. Las mayúsculas no importan.
- El tipo también debe coincidir: en **Equipo** solo se buscan objetos de tipo Equipo y en **Recursos** solo de tipo Recurso. No sirve para añadir armas.

Si un nombre no se encuentra, se omite sin avisar. Como los objetos del mundo tienen prioridad, puedes crear tu propia versión de uno del compendio con el mismo nombre.

### Arma

Usa las flechas para elegir el valor **inicial** de cada distancia entre estos: `-`, `0`, `1`, `1d6`, `1d10`, `2d6`, `2d10`, `3d10` y `1d100`. El **máximo** se calcula solo, dos pasos por encima del inicial.

Configura el arma antes de dársela a un personaje. Al arrastrarla, el personaje recibe esos valores como punto de partida. Si después cambias el valor inicial en la copia del personaje, el valor con el que tira no cambia.

### Equipo y recurso

El campo **Usos** indica cuántas calaveras aparecen en la hoja del personaje. El equipo puede tener 0 usos y entonces no muestra ninguna. Un recurso tiene como mínimo 1.

### Medalla

El campo **Barras** se cambia con las flechas. Para añadir una barra a la medalla de un personaje, edítala desde su hoja con el lápiz.

### Habilidad alienígena

Solo tiene descripción. Sus efectos los aplica el director de juego.

## Tiradas y chat

### Tirada de habilidad

Pulsa las siglas **HC**, **HFC** o **HA** en la hoja. El sistema tira 1d10, lo compara con el valor y publica el resultado en el chat: «¡Toma ya!» si es un éxito y «La has cagado» si es un fallo.

### Tirada de bajas

1. Pulsa el valor del arma en la distancia que corresponda.
2. En el mensaje del chat, pulsa **Añadir bajas al contador**.

Las bajas se suman a la misión actual y al total del personaje. Cada tirada se puede añadir **una sola vez**: después el botón muestra «Bajas añadidas». Pueden pulsarlo el jugador que hizo la tirada y el director de juego.

El sistema no descuenta Fichas de Peligro ni marca heridas. Eso se hace a mano en cada hoja.

## Combate e iniciativa

1. Coloca los tokens en la escena y añádelos al rastreador de combate.
2. Tira de una de estas dos formas:
   - **Desde la hoja**, pulsando HC, HFC o HA. Si hay un combate en el rastreador y el actor participa en él, esa tirada fija también su iniciativa.
   - **Desde el rastreador**, con el botón de iniciativa. Se tira siempre HC para los personajes y HA para los alienígenas. Si un personaje va a usar HFC, tira desde su hoja.
3. El rastreador ordena a los participantes: primero los éxitos y después los fallos, de mayor a menor en ambos casos. Los fallos aparecen con un valor de 0 o negativo.
4. Al pasar de ronda, las iniciativas se vacían para volver a tirar.

Mientras haya un combate abierto, cada nueva tirada de habilidad de un participante **sustituye** su iniciativa. Si necesitas una tirada que no cuente para el orden, corrige después la iniciativa en el rastreador.

Si tienes varios tokens del mismo alienígena, tira desde la hoja de cada token y no desde la del actor original, para que la iniciativa se asigne al token correcto.

## Entre batallas, planetas y misiones

El sistema no reinicia nada por su cuenta. Cuando corresponda según las reglas, revisa en cada hoja de personaje:

- las casillas de **Salud**;
- las casillas de **Una vez por planeta**;
- los **usos** de equipo y recursos;
- las bajas de la **misión actual**: ponlas a 0 y el total se conserva;
- el **historial** de misiones y heridas;
- los **flashbacks** que pasen a estar disponibles;
- las **mejoras de armas**, los rangos y las medallas.

## Qué puede hacer cada usuario

| Acción | Director de juego | Jugador propietario | Jugador observador |
| --- | :---: | :---: | :---: |
| Ver la hoja y desplegar descripciones | Sí | Sí | Sí |
| Enviar un objeto al chat | Sí | Sí | Sí |
| Editar los datos del personaje | Sí | Sí | No |
| Tirar desde la hoja | Sí | Sí | No |
| Marcar usos y cambiar flashbacks | Sí | Sí | No |
| Añadir las bajas de una tirada | Sí | Las suyas | No |
| Mejorar armas | Sí | No | No |
| Editar y eliminar objetos desde la hoja | Sí | No | No |

Un jugador propietario puede arrastrar a su hoja cualquier objeto que tenga a la vista. Si quieres repartirlos tú, oculta el compendio a los jugadores.

## Problemas frecuentes

**Algunas imágenes de rangos y armas no se ven.**
Los rangos y las armas del compendio usan imágenes que no se distribuyen con el sistema. Puedes poner las tuyas: importa el objeto al mundo, pulsa su imagen y elige otra. En el caso de los rangos, hazlo antes de asignarlos, porque el personaje recibe la imagen del rango.

**Al asignar un rango faltan objetos.**
Algunos rangos del compendio nombran objetos que no existen en él con ese nombre y tipo:

| En el rango | Qué hacer |
| --- | --- |
| Mochila, Radio, Manual de supervivencia muy usado | Crea un objeto de tipo Equipo con ese nombre. |
| Cápsula de Desembarco | Arrastra el recurso «Cápsulas de desembarco». |
| Transmisor de Armadura de Campo Kinético | Arrastra el recurso «Armadura de Campo Kinético». |
| Bomba ATPC | Arrastra el arma «Bomba ATPC». |

Si creas en el mundo objetos con el nombre exacto y el tipo que pide el rango, se añadirán solos la próxima vez que lo asignes.

**Las bajas o las heridas no aparecen en la hoja del personaje.**
Lo más probable es que el token no esté vinculado al actor. Activa **Vincular datos del actor** en la configuración del token. Los tokens ya colocados hay que cambiarlos uno a uno o volver a colocarlos.

**Cambio la barra del token y no pasa nada.**
La barra principal solo es informativa. En los personajes depende de las casillas de Salud y en los alienígenas de las fichas de la batalla. Cambia esos datos en la hoja.

**No puedo pulsar «Añadir bajas al contador».**
Solo pueden hacerlo quien hizo la tirada y el director de juego, y una vez por tirada.

**No puedo escribir en una cualidad o un defecto.**
Pulsa su botón hasta que esté en estado **Disponible**.

---

¿Has encontrado un error? Cuéntalo en las [incidencias del repositorio](https://github.com/pplurueda/masacre/issues).
