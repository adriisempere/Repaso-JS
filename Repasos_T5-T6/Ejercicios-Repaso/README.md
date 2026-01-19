# 📚 Ejercicios de Programación Orientada a Objetos en JavaScript

Este documento contiene una colección completa de ejercicios para practicar todos los conceptos de POO en JavaScript, desde los fundamentos hasta conceptos avanzados.

## 📋 Índice

1. [Clases y Objetos Básicos](#1-clases-y-objetos-básicos)
2. [Constructores y Propiedades](#2-constructores-y-propiedades)
3. [Métodos](#3-métodos)
4. [Encapsulación](#4-encapsulación)
5. [Getters y Setters](#5-getters-y-setters)
6. [Herencia](#6-herencia)
7. [Polimorfismo](#7-polimorfismo)
8. [Métodos y Propiedades Estáticas](#8-métodos-y-propiedades-estáticas)
9. [Prototipos](#9-prototipos)
10. [Composición](#10-composición)
11. [Abstracción](#11-abstracción)
12. [Mixins](#12-mixins)
13. [Proyectos Integradores](#13-proyectos-integradores)

---

## 1. Clases y Objetos Básicos

### Ejercicio 1.1: Primera Clase
Crea una clase `Persona` con las propiedades `nombre` y `edad`. Instancia al menos 3 objetos diferentes.

### Ejercicio 1.2: Objeto Literal vs Clase
Crea el mismo objeto usando:
- a) Notación literal de objetos
- b) Una clase

Compara las diferencias.

### Ejercicio 1.3: Clase Libro
Crea una clase `Libro` con propiedades: `titulo`, `autor`, `año`, `genero`. Crea 5 libros diferentes.

### Ejercicio 1.4: Array de Objetos
Crea una clase `Producto` y almacena 10 productos en un array. Cada producto debe tener: `nombre`, `precio`, `categoria`, `stock`.

---

## 2. Constructores y Propiedades

### Ejercicio 2.1: Constructor con Validación
Crea una clase `CuentaBancaria` cuyo constructor valide que:
- El saldo inicial sea mayor o igual a 0
- El número de cuenta tenga exactamente 10 dígitos

### Ejercicio 2.2: Valores por Defecto
Crea una clase `Coche` donde algunos parámetros del constructor tengan valores por defecto:
- `marca` (requerido)
- `modelo` (requerido)
- `color` (por defecto: "blanco")
- `año` (por defecto: año actual)

### Ejercicio 2.3: Constructor Sobrecargado
Simula sobrecarga de constructores creando una clase `Rectangulo` que pueda ser instanciada de diferentes formas:
- Con ancho y alto
- Solo con un lado (cuadrado)
- Sin parámetros (valores por defecto)

### Ejercicio 2.4: Propiedades Calculadas
Crea una clase `Triangulo` que reciba base y altura en el constructor, y calcule automáticamente el área al instanciarse.

---

## 3. Métodos

### Ejercicio 3.1: Métodos Básicos
Crea una clase `Calculadora` con métodos:
- `sumar(a, b)`
- `restar(a, b)`
- `multiplicar(a, b)`
- `dividir(a, b)` (con validación para división por cero)

### Ejercicio 3.2: Métodos que Modifican Estado
Crea una clase `ContadorClics` con:
- Propiedad `clics` iniciada en 0
- Método `incrementar()` que suma 1
- Método `decrementar()` que resta 1
- Método `reset()` que vuelve a 0
- Método `obtenerValor()` que retorna el valor actual

### Ejercicio 3.3: Métodos Encadenados
Crea una clase `Constructor` con métodos que retornen `this` para poder encadenarlos:
```javascript
const resultado = new Constructor()
  .agregar("Hola")
  .agregar(" ")
  .agregar("Mundo")
  .obtener(); // "Hola Mundo"
```

### Ejercicio 3.4: Método toString()
Sobrescribe el método `toString()` en una clase `Empleado` para que retorne una representación legible del objeto.

---

## 4. Encapsulación

### Ejercicio 4.1: Propiedades Privadas con #
Crea una clase `Password` con una propiedad privada `#contraseña` que no pueda ser accedida directamente desde fuera.

### Ejercicio 4.2: Simulación de Privacidad con Closures
Antes de que existiera `#`, se usaban closures. Implementa una clase usando el patrón de función constructora con variables privadas.

### Ejercicio 4.3: Información Sensible
Crea una clase `TarjetaCredito` que almacene:
- Número de tarjeta (privado)
- CVV (privado)
- Nombre del titular (público)
- Método para mostrar solo los últimos 4 dígitos

### Ejercicio 4.4: Encapsulación de Lógica
Crea una clase `CarritoCompras` donde la lógica de cálculo de precios esté encapsulada en métodos privados.

---

## 5. Getters y Setters

### Ejercicio 5.1: Getter Simple
Crea una clase `Circulo` con:
- Propiedad privada `#radio`
- Getter para `area` que calcule πr²
- Getter para `circunferencia` que calcule 2πr

### Ejercicio 5.2: Setter con Validación
Crea una clase `Edad` donde el setter valide que:
- La edad sea un número
- La edad esté entre 0 y 150

### Ejercicio 5.3: Propiedad Virtual
Crea una clase `Persona` con `nombre` y `apellido`, y un getter `nombreCompleto` que los combine. También un setter que permita asignar el nombre completo y lo divida.

### Ejercicio 5.4: Getter y Setter para Arrays
Crea una clase `Playlist` con:
- Array privado de canciones
- Getter que retorne una copia del array (no el original)
- Setter que valide que solo se agreguen strings

### Ejercicio 5.5: Propiedades de Solo Lectura
Crea una clase `Configuracion` donde algunas propiedades solo tengan getter (sean de solo lectura).

---

## 6. Herencia

### Ejercicio 6.1: Herencia Básica
Crea una clase base `Animal` y clases derivadas `Perro`, `Gato`, `Pajaro`.

### Ejercicio 6.2: super en Constructor
Crea una clase `Vehiculo` y una clase `Moto` que herede de ella. La clase `Moto` debe agregar la propiedad `cilindrada`.

### Ejercicio 6.3: Jerarquía de 3 Niveles
Crea una jerarquía:
- `Figura` (base)
- `FiguraConVolumen` (hereda de Figura)
- `Esfera` (hereda de FiguraConVolumen)

### Ejercicio 6.4: Herencia con Arrays
Crea una clase `ListaGenerica` y una clase `ListaNumeros` que solo acepte números, validando en cada operación.

### Ejercicio 6.5: Uso de instanceof
Crea un sistema con varias clases heredadas y una función que use `instanceof` para determinar el tipo de objeto.

---

## 7. Polimorfismo

### Ejercicio 7.1: Sobrescritura de Métodos
Crea una clase `Forma` con un método `calcularArea()`. Crea clases `Cuadrado`, `Circulo`, `Triangulo` que sobrescriban este método.

### Ejercicio 7.2: Método Abstracto
Simula un método abstracto (aunque JS no los tiene nativamente) en una clase `Transporte` y obliga a las clases hijas a implementarlo.

### Ejercicio 7.3: Polimorfismo en Arrays
Crea un array con diferentes tipos de figuras y calcula el área total iterando sobre ellas.

### Ejercicio 7.4: super en Métodos
Crea una clase `Notificacion` con un método `enviar()`, y una clase `NotificacionUrgente` que sobrescriba el método pero llame a `super.enviar()` primero.

### Ejercicio 7.5: Duck Typing
Crea diferentes objetos que no hereden de la misma clase pero tengan los mismos métodos. Demuestra que pueden ser usados intercambiablemente.

---

## 8. Métodos y Propiedades Estáticas

### Ejercicio 8.1: Contador de Instancias
Crea una clase `Usuario` con una propiedad estática que cuente cuántas instancias se han creado.

### Ejercicio 8.2: Métodos Helper
Crea una clase `Matematicas` con métodos estáticos útiles:
- `factorial(n)`
- `esPrimo(n)`
- `fibonacci(n)`

### Ejercicio 8.3: Constantes de Clase
Crea una clase `Color` con propiedades estáticas para colores comunes (ROJO, AZUL, VERDE, etc.).

### Ejercicio 8.4: Factory Method
Crea una clase `Fecha` con un método estático `crear()` que pueda crear fechas de diferentes formas:
- `Fecha.crear("2024-01-15")`
- `Fecha.crear(2024, 1, 15)`
- `Fecha.crearHoy()`

### Ejercicio 8.5: Singleton
Implementa el patrón Singleton usando propiedades estáticas para asegurar que solo exista una instancia de la clase.

---

## 9. Prototipos

### Ejercicio 9.1: Entender el Prototipo
Crea una función constructora y añade métodos a su prototipo. Compara con el uso de clases.

### Ejercicio 9.2: Cadena de Prototipos
Investiga y muestra la cadena de prototipos de un objeto creado con una clase que hereda de otra.

### Ejercicio 9.3: Modificar Object.prototype
(Solo para aprendizaje) Añade un método al prototipo de Object y observa cómo afecta a todos los objetos.

### Ejercicio 9.4: Herencia Prototípica Manual
Implementa herencia sin usar la palabra clave `class`, solo con funciones constructoras y prototipos.

### Ejercicio 9.5: hasOwnProperty vs in
Crea ejemplos que demuestren la diferencia entre `hasOwnProperty()` y el operador `in`.

---

## 10. Composición

### Ejercicio 10.1: Composición vs Herencia
Crea un ejemplo donde la composición sea mejor que la herencia. Por ejemplo, un `Smartphone` que tenga una `Camara` y un `GPS` en lugar de heredar de ellos.

### Ejercicio 10.2: Múltiples Componentes
Crea una clase `Ordenador` que esté compuesta por:
- `Procesador`
- `RAM`
- `DiscoDuro`
- `TarjetaGrafica`

### Ejercicio 10.3: Inyección de Dependencias
Crea una clase `Aplicacion` que reciba sus dependencias en el constructor en lugar de crearlas internamente.

### Ejercicio 10.4: Delegación
Crea una clase que delegue la ejecución de ciertos métodos a objetos contenidos.

---

## 11. Abstracción

### Ejercicio 11.1: Interfaz Común
Crea una "interfaz" (simulada en JS) para diferentes tipos de reproductores de medios con métodos: `play()`, `pause()`, `stop()`.

### Ejercicio 11.2: Clase Abstracta Simulada
Crea una clase base que lance errores si intentan llamar a métodos que deberían ser implementados por las clases hijas.

### Ejercicio 11.3: API Simplificada
Crea una clase `BaseDatos` que abstraiga la complejidad de operaciones CRUD y presente una interfaz simple al usuario.

### Ejercicio 11.4: Fachada
Implementa el patrón Facade para simplificar un sistema complejo.

---

## 12. Mixins

### Ejercicio 12.1: Mixin Básico
Crea un mixin `Volador` que pueda ser añadido a diferentes clases de animales.

### Ejercicio 12.2: Múltiples Mixins
Crea una clase que use varios mixins:
- `Serializable` (para convertir a JSON)
- `Validable` (para validar datos)
- `Observable` (para observar cambios)

### Ejercicio 12.3: Mixin con Estado
Crea un mixin que no solo añada métodos, sino también propiedades.

### Ejercicio 12.4: Condicional de Mixins
Crea un sistema donde los mixins se apliquen condicionalmente según las necesidades.

---

## 13. Proyectos Integradores

### Proyecto 13.1: Sistema de Gestión de Biblioteca
Implementa un sistema completo con:
- Clases: `Biblioteca`, `Libro`, `Usuario`, `Prestamo`
- Herencia: diferentes tipos de usuarios (Estudiante, Profesor)
- Encapsulación: información sensible protegida
- Métodos estáticos: para estadísticas
- Getters/Setters: para validación

**Requisitos:**
- Los usuarios pueden tomar prestados libros
- Hay límites de préstamos según el tipo de usuario
- Los libros tienen estados (disponible, prestado, en mantenimiento)
- Sistema de multas por retraso
- Búsqueda de libros por diferentes criterios

### Proyecto 13.2: Tienda Online
Crea un sistema de e-commerce con:
- `Producto`, `Categoria`, `Cliente`, `Carrito`, `Pedido`
- Diferentes tipos de productos con propiedades específicas
- Sistema de descuentos y promociones
- Métodos de pago (composición)
- Cálculo de envío según ubicación

**Requisitos:**
- Validación de stock
- Cálculo de totales con impuestos
- Historial de compras
- Sistema de valoraciones
- Productos relacionados

### Proyecto 13.3: Red Social Simple
Diseña una red social básica:
- `Usuario`, `Publicacion`, `Comentario`, `Mensaje`
- Sistema de seguidores
- Timeline personalizado
- Notificaciones
- Privacidad (público, amigos, privado)

**Requisitos:**
- Los usuarios pueden crear publicaciones
- Sistema de likes y comentarios
- Mensajería privada
- Búsqueda de usuarios
- Feed de noticias

### Proyecto 13.4: Sistema de Gestión Escolar
Implementa:
- `Escuela`, `Estudiante`, `Profesor`, `Curso`, `Materia`, `Calificacion`
- Cálculo de promedios
- Asistencia
- Horarios
- Reportes

**Requisitos:**
- Inscripción de estudiantes en cursos
- Asignación de profesores a materias
- Registro de calificaciones
- Cálculo de promedios ponderados
- Generación de boletines

### Proyecto 13.5: Juego de Rol (RPG)
Crea un sistema de juego con:
- `Personaje`, `Guerrero`, `Mago`, `Arquero`
- `Arma`, `Armadura`, `Pocion`
- `Enemigo`, `Jefe`
- Sistema de combate
- Inventario

**Requisitos:**
- Diferentes clases de personajes con habilidades únicas
- Sistema de experiencia y niveles
- Inventario limitado
- Combate por turnos
- Efectos de estado (envenenado, paralizado, etc.)

### Proyecto 13.6: Aplicación de Tareas (Todo App)
Desarrolla:
- `Tarea`, `Proyecto`, `Etiqueta`, `Usuario`
- Prioridades
- Fechas límite
- Categorías
- Filtros y búsqueda

**Requisitos:**
- CRUD completo de tareas
- Organización por proyectos
- Sistema de etiquetas
- Filtros múltiples
- Estadísticas de productividad

### Proyecto 13.7: Sistema de Reservas de Hotel
Implementa:
- `Hotel`, `Habitacion`, `Reserva`, `Cliente`, `Servicio`
- Diferentes tipos de habitaciones
- Precios dinámicos
- Disponibilidad
- Servicios adicionales

**Requisitos:**
- Búsqueda de disponibilidad
- Cálculo de precios según temporada
- Gestión de check-in/check-out
- Servicios adicionales (spa, restaurante)
- Cancelaciones y reembolsos

### Proyecto 13.8: Sistema de Transporte Público
Crea:
- `Vehiculo`, `Bus`, `Tren`, `Metro`
- `Ruta`, `Parada`, `Horario`
- `Pasajero`, `Tarjeta`
- Sistema de pago

**Requisitos:**
- Cálculo de rutas
- Horarios y frecuencias
- Tarifas según distancia
- Recarga de tarjetas
- Estadísticas de uso

---

## 🎯 Niveles de Dificultad

- 🟢 **Principiante**: Ejercicios 1.x - 4.x
- 🟡 **Intermedio**: Ejercicios 5.x - 9.x
- 🔴 **Avanzado**: Ejercicios 10.x - 12.x
- 🟣 **Experto**: Proyectos 13.x

---

## 📝 Consejos para Practicar

1. **No mires la solución inmediatamente**: Intenta resolver cada ejercicio por tu cuenta primero.

2. **Escribe tests**: Para cada ejercicio, intenta escribir casos de prueba.

3. **Refactoriza**: Una vez que funcione, mejora tu código.

4. **Documenta**: Añade comentarios explicando tu razonamiento.

5. **Compara soluciones**: Después de resolver, busca otras formas de hacerlo.

6. **Construye sobre lo anterior**: Los ejercicios están diseñados para ir aumentando en complejidad.

---

## 🔗 Recursos Adicionales

- [MDN - Clases](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Classes)
- [MDN - Herencia](https://developer.mozilla.org/es/docs/Web/JavaScript/Inheritance_and_the_prototype_chain)
- [JavaScript.info - POO](https://javascript.info/classes)

---

## 📊 Seguimiento de Progreso

Marca con ✅ los ejercicios que completes:

### Básicos (1-4)
- [ ] Ejercicio 1.1
- [ ] Ejercicio 1.2
- [ ] Ejercicio 1.3
- [ ] Ejercicio 1.4
- [ ] Ejercicio 2.1
- [ ] Ejercicio 2.2
- [ ] Ejercicio 2.3
- [ ] Ejercicio 2.4
- [ ] Ejercicio 3.1
- [ ] Ejercicio 3.2
- [ ] Ejercicio 3.3
- [ ] Ejercicio 3.4
- [ ] Ejercicio 4.1
- [ ] Ejercicio 4.2
- [ ] Ejercicio 4.3
- [ ] Ejercicio 4.4

### Intermedios (5-9)
- [ ] Ejercicio 5.1
- [ ] Ejercicio 5.2
- [ ] Ejercicio 5.3
- [ ] Ejercicio 5.4
- [ ] Ejercicio 5.5
- [ ] Ejercicio 6.1
- [ ] Ejercicio 6.2
- [ ] Ejercicio 6.3
- [ ] Ejercicio 6.4
- [ ] Ejercicio 6.5
- [ ] Ejercicio 7.1
- [ ] Ejercicio 7.2
- [ ] Ejercicio 7.3
- [ ] Ejercicio 7.4
- [ ] Ejercicio 7.5
- [ ] Ejercicio 8.1
- [ ] Ejercicio 8.2
- [ ] Ejercicio 8.3
- [ ] Ejercicio 8.4
- [ ] Ejercicio 8.5
- [ ] Ejercicio 9.1
- [ ] Ejercicio 9.2
- [ ] Ejercicio 9.3
- [ ] Ejercicio 9.4
- [ ] Ejercicio 9.5

### Avanzados (10-12)
- [ ] Ejercicio 10.1
- [ ] Ejercicio 10.2
- [ ] Ejercicio 10.3
- [ ] Ejercicio 10.4
- [ ] Ejercicio 11.1
- [ ] Ejercicio 11.2
- [ ] Ejercicio 11.3
- [ ] Ejercicio 11.4
- [ ] Ejercicio 12.1
- [ ] Ejercicio 12.2
- [ ] Ejercicio 12.3
- [ ] Ejercicio 12.4

### Proyectos
- [ ] Proyecto 13.1 - Biblioteca
- [ ] Proyecto 13.2 - Tienda Online
- [ ] Proyecto 13.3 - Red Social
- [ ] Proyecto 13.4 - Gestión Escolar
- [ ] Proyecto 13.5 - Juego RPG
- [ ] Proyecto 13.6 - Todo App
- [ ] Proyecto 13.7 - Reservas Hotel
- [ ] Proyecto 13.8 - Transporte Público

---

## 🚀 Reto Final

Una vez completados todos los ejercicios y proyectos, intenta crear tu propio proyecto que combine todos los conceptos aprendidos. Algunas ideas:

- Sistema de gestión de hospital
- Plataforma de streaming
- Aplicación de fitness
- Sistema de gestión de inventario
- Juego de estrategia
- Aplicación de presupuesto personal
- Sistema de gestión de eventos
- Marketplace de freelancers

---

**¡Buena suerte con tu aprendizaje de POO en JavaScript! 💪**
