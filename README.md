# FinanFlow
Prototipo académico de HCI for UX Design — UPC. React, TypeScript, Vite y CSS/Tailwind. Conserva los cuatro archivos fuente exportados de Figma Make.

## Publicación
1. Crear un repositorio público FinanFlow en GitHub.
2. Extraer el ZIP y subir todos los archivos y carpetas, incluida `.github/workflows/deploy.yml`, a la raíz de la rama `main`. No subir el ZIP como único archivo.
3. En Settings > Pages > Build and deployment > Source, seleccionar GitHub Actions.
4. En Actions, abrir Deploy FinanFlow to GitHub Pages y pulsar Run workflow (main). Esperar que build y deploy finalicen correctamente.
5. Abrir la URL indicada en Settings > Pages. Normalmente https://USUARIO.github.io/FinanFlow/.

Alternativa para subir desde una terminal, situada en la carpeta extraída:
```sh
git init
git add .
git commit -m "Initial FinanFlow prototype"
git branch -M main
git remote add origin https://github.com/USUARIO/FinanFlow.git
git push -u origin main
```

## Desarrollo local
Node.js 22 y npm.
```sh
npm install
npm run dev
npm run build
npm run preview
```
El primer npm install genera package-lock.json; se recomienda subirlo al repositorio y cambiar npm install por npm ci en el workflow para futuras compilaciones reproducibles.

## Alcance y verificación
Prototipo de interfaz con datos de demostración; no ofrece autenticación real, conexión bancaria ni persistencia de datos. No introducir datos financieros personales ni contraseñas reales. La configuración específica de Figma Make se sustituyó por Vite estándar con rutas relativas para Pages. Se conserva la fuente original, incluyendo la fuente tipográfica externa Inter. La instalación y compilación no pudieron comprobarse en el entorno de preparación por falta de acceso al registro npm; verificar el primer workflow antes de entregar.
