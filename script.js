// Captura de datos
let nombre = prompt("Ingresa tu nombre completo:");
let email = prompt("Ingresa tu correo electrónico:");
let password = prompt("Ingresa tu contraseña:");

// Validaciones
if (!nombre || nombre.trim() === "") {
    console.log("❌ Error: El campo 'nombre' no puede estar vacío.");
} else if (!email || email.trim() === "") {
    console.log("❌ Error: El campo 'email' no puede estar vacío.");
} else if (!email.includes("@") || !email.includes(".")) {
    console.log("❌ Error: El correo electrónico no es válido.");
} else if (!password || password.trim() === "") {
    console.log("❌ Error: El campo 'contraseña' no puede estar vacío.");
} else if (password.length < 8) {
    console.log("❌ Error: La contraseña debe tener al menos 8 caracteres.");
} else {
    console.log(`✅ Registro exitoso. ¡Bienvenido, ${nombre}!`);
}

