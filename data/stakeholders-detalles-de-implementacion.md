---
title: "Deja de perder la atención de tus stakeholders"
excerpt: "Qué aprendí haciendo pitches y por qué explicar lo que cambió para el negocio es parte de hacer bien el trabajo técnico."
date: "2026-11-28T00:00:00.000Z"
cover:
  src: "stakeholders-detalles-de-implementacion/microfono-en-podio.jpg"
  alt: "Micrófono de podio frente a luces de escenario desenfocadas"
---

Hace tiempo, en una presentación con mis compañeros de equipo, les compartí algunas técnicas para comunicarnos de forma más proactiva con nuestros stakeholders. Una de las cosas que les decía era esta:

> Un stakeholder pierde la atención tan pronto como empiezo a hablar del cambio en el *stored procedure* de la base de datos de respaldo, del *backup* y demás. Son palabras que dicen mucho, pero que al final no dicen nada. ¿Qué cambió para la persona que usa el sistema o para el negocio?

## Lo que aprendí haciendo pitches

Antes de meterme de lleno en la programación, me gustaba ir a eventos como Startup Weekend y a hackatones. Ahí el *pitch* tenía un límite de tiempo. A veces eran cinco minutos. En ese tiempo tenías que explicar tu idea y por qué valía la pena votar por ella.

En el Startup Weekend en el que participé me recomendaron usar la [regla 10/20/30 de Guy Kawasaki](https://guykawasaki.com/the_102030_rule/): diez diapositivas, veinte minutos y una fuente de al menos treinta puntos. Lo que aprendí haciendo esos pitches me ha ayudado muchísimo para presentarles ideas a directores, managers y otras personas no técnicas.

## Un lenguaje que podamos compartir

En programación tenemos un concepto que mucha gente referencia: [*Domain-Driven Design*, de Eric Evans](https://www.domainlanguage.com/ddd/reference/). Y, aunque lo citamos mucho, no siempre parece que lo pongamos en práctica. Una de sus ideas es el *lenguaje ubicuo*: que quienes construyen el software y quienes conocen el negocio usen las mismas palabras para hablar de cómo funciona ese negocio. Lo valioso no es que todas las palabras sean sencillas. Es que signifiquen lo mismo para las dos partes.

![Dos personas usan «pagado» para referirse a una autorización y a dinero recibido. En el pizarrón, distinguen ambos términos.](/images/stakeholders-detalles-de-implementacion/lenguaje-compartido.png)

En tecnología hacemos mucho esto de hablar con abstracciones. Para explicar algo, a veces basta una analogía. Pienso en los divulgadores científicos y en el gato de Schrödinger. Podemos seguir la historia del gato sin saber hacer las cuentas de la mecánica cuántica. El gato es parte de un experimento mental: no es una descripción literal de cómo funciona el mundo. Sirve para que alguien que no se dedica a la física pueda entrar a la conversación.

## Cuando el detalle técnico se vuelve una excusa

A veces algo sí es difícil. Y a veces usamos una explicación complicada para que nadie pregunte por qué hicimos mal el trabajo. (Antes de la IA, hasta para no escribir tests había una explicación. Ahora parece que hay tests para todo.)

Así también maleducamos a nuestros stakeholders. Les damos una explicación técnica para justificar por qué algo no se pudo hacer, y esa explicación se vuelve una excusa que llevan a su día a día. He escuchado muchas de esas excusas pasar de un stakeholder a otro hasta llegar a dirección. Años después, escucho a un director decir que dos sistemas no son compatibles o que uno de ellos no soporta cierta cosa.

Luego voy a revisar el trabajo y encuentro justo lo contrario de lo que me contaron:

> Los sistemas sí podían funcionar juntos. La implementación estaba mal hecha.

Quien hizo el trabajo, por inexperiencia o por incapacidad, no supo hacerlo bien y le dio una excusa al stakeholder. Años después, esa misma excusa se sigue usando para tomar decisiones como si fuera una limitación del sistema.

## Esto también pasa fuera de la programación

Menciono la programación porque es lo que tengo más cerca. Pero piensa en cuando vas al médico, al nutriólogo o con un contador y te explican algo usando conceptos que tú no tienes por qué conocer. A lo mejor la explicación es correcta, pero sales sin entender qué significa para ti o qué tienes que hacer después. Es la misma sensación que puede tener alguien al salir de una demo de software.

No siempre es una excusa. A veces, como profesional, estás tan acostumbrado a hablar de cierta forma que ya no te das cuenta de qué parte de tu explicación no se entiende. Por eso creo que vale la pena aprender un poco de los divulgadores: usar palabras que la otra persona conozca, una analogía cuando ayude y el detalle técnico cuando de verdad haga falta.

Ahí está, para mí, la diferencia entre saber hacer un trabajo técnico y ejercerlo como profesional. Saber cómo lo hiciste es parte de tu oficio. También es parte de tu trabajo explicarle a alguien que no se dedica a lo mismo qué cambió, por qué le importa o qué decisión tiene que tomar.

En tu próxima demo, prueba empezar por lo que cambió para la persona que usa el sistema. Si después alguien te pregunta cómo lo implementaste, ahí sí cuéntale lo del *stored procedure*.

*Foto de portada: [A S M Jobaer, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Gooseneck_microphone_on_podium_with_stage_bokeh_lights_01.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Imagen redimensionada y encuadrada para la portada.*
