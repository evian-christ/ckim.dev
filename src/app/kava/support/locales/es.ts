import type { SupportContent } from "./types";

export const es: SupportContent = {
  lang: "es",
  label: "Español",
  metaTitle: "Kava — Soporte",
  description: "Ayuda para conectar Google Drive, OneDrive, Dropbox y otras bibliotecas de Kava, leer sin conexión, gestionar portadas y eliminar datos.",
  heading: "Soporte",
  intro: "Ayuda para conectar tus bibliotecas y leer tus propios libros con Kava. La disponibilidad de las funciones depende de la versión de la app y de la plataforma.",
  sections: [
    {
      title: "¿Cómo conecto una biblioteca en la nube?",
      paragraphs: ["Donde esté disponible, abre los ajustes de conexión de Kava, añade una conexión y elige Google Drive, OneDrive o Dropbox. Inicia sesión en la pantalla de autorización del proveedor, permite el acceso a los archivos, elige tu carpeta de biblioteca existente y conéctala. Kava muestra los libros compatibles de esa carpeta y de sus subcarpetas compatibles. No necesitas una cuenta de Kava ni un servidor de libros aparte. El permiso solicitado puede abarcar más de tu cuenta en la nube que la carpeta que se muestra en Kava; consulta la política de privacidad para conocer el alcance de cada proveedor. Kava usa permisos de lectura y no sube, edita ni elimina los originales."],
    },
    {
      title: "¿Qué cuentas y carpetas son compatibles?",
      paragraphs: [
        "Google Drive: carpetas de Mi unidad y una cuenta de Google a la vez. Varias carpetas de esa cuenta están sujetas a los límites de conexión de Kava. Las unidades compartidas de Workspace, los accesos directos de Drive y los documentos de Google no forman parte de la compatibilidad actual.",
        "OneDrive: cuentas personales de Microsoft, actualmente en pruebas en iPhone y iPad. No se admiten cuentas profesionales o educativas ni bibliotecas de SharePoint. El inicio de sesión de OneDrive no está disponible por ahora en Kava para Mac.",
        "Dropbox: carpetas existentes de tu espacio personal. No se incluyen los espacios de equipo ni la administración de equipos de Dropbox Business. Donde se admita, varias cuentas y carpetas siguen los límites de conexión y de Pro de Kava.",
      ],
    },
    {
      title: "Falta una conexión o el inicio de sesión no terminó",
      paragraphs: [
        "Las conexiones en la nube están en pruebas y es posible que no aparezcan en la versión instalada o en todas las plataformas. La verificación de la app por parte del proveedor, las restricciones de acceso en modo de desarrollo o las limitaciones de la cuenta también pueden afectar al inicio de sesión. Este sitio web no anuncia ninguna aprobación ni lanzamiento público por parte de Google, Microsoft o Dropbox.",
        "Si cancelaste el inicio de sesión, vuelve a Kava e inténtalo de nuevo. Si el acceso caducó o se revocó, vuelve a iniciar sesión con la misma cuenta. Para OneDrive, elige una cuenta personal de Microsoft. Si el proveedor muestra una advertencia de app no verificada o bloquea el inicio de sesión, escribe al correo de soporte con el mensaje mostrado. Nunca compartas un código de inicio de sesión, una contraseña ni un token.",
      ],
    },
    {
      title: "¿Puedo leer sin conexión?",
      paragraphs: ["Un libro remoto debe terminar de descargarse antes de poder leerlo sin conexión. Ábrelo una vez, acepta la descarga cuando se te pida y espera a que se abra el lector. Después, las copias completas se pueden leer sin conexión, incluso tras reiniciar la app, mientras la conexión siga activada. Ver la lista de una biblioteca no descarga todos los libros. Al eliminar una descarga se borra su copia local; para volver a abrir el libro será necesario descargarlo de nuevo. Las descargas desde el menú y las conexiones múltiples pueden requerir Kava Pro; las descargas para leer siguen la política de lectura de la app."],
    },
    {
      title: "El libro aparece, pero falta la portada",
      paragraphs: ["Las portadas pueden provenir de una imagen aparte, de la miniatura del proveedor de la nube o de la extracción desde un libro compatible. Si no se puede leer una portada válida, Kava puede mostrar una portada predeterminada aunque el original esté disponible. Comprueba si el libro se abre, si su formato es compatible y si está protegido con contraseña o dañado. Actualiza la biblioteca si el archivo cambió. Al informar del problema, indica el servicio, el formato del archivo y el error mostrado; no hace falta enviar el libro."],
    },
    {
      title: "¿Problemas con un servidor o una carpeta compartida?",
      paragraphs: ["Revisa el servicio seleccionado, la dirección, las credenciales y los permisos de la biblioteca. Para Kavita, Komga u OPDS, comprueba que la dirección se abra en el navegador. Para SMB, revisa la dirección del recurso compartido y los permisos de la cuenta. Si el servicio está en una red privada, conéctate a esa red o a la VPN necesaria. Nunca envíes tu API Key, tu contraseña ni tu token de inicio de sesión en una solicitud de soporte."],
    },
    {
      title: "¿Qué archivos puedo leer?",
      paragraphs: ["Los lectores de Kava admiten CBZ, ZIP, CBR, RAR, PDF, EPUB y TXT. Usa la opción de añadir/importar de la biblioteca de archivos para elegir libros o una carpeta, o abre libros compatibles desde una biblioteca conectada. Es posible que no se abran archivos protegidos con contraseña o DRM, dañados o con variantes de archivo comprimido poco habituales. Deja suficiente espacio libre para el archivo original y los datos temporales de lectura. Conectar una carpeta en la nube no convierte los documentos de Google ni otros documentos nativos de la nube en libros compatibles."],
    },
    {
      title: "¿Cómo desconecto o elimino datos?",
      paragraphs: [
        "Elimina una biblioteca guardada en los ajustes de conexión de Kava. Las copias descargadas se eliminan desde la gestión de descargas, los archivos importados desde Gestionar archivos y las cachés de portadas desde Ajustes de caché. Son acciones independientes: eliminar una conexión no borra automáticamente las copias descargadas ni revoca la autorización concedida al proveedor. Al eliminar la última conexión de una cuenta se borra su información de inicio de sesión local; si no es la última, otras conexiones pueden seguir usando esa cuenta.",
        "Google: quita Kava de las conexiones de terceros de tu cuenta de Google. Microsoft: quita Kava en la gestión de permisos de apps de tu cuenta personal de Microsoft. Dropbox: desconecta Kava en Apps conectadas, dentro de la configuración de tu cuenta de Dropbox. Encontrarás los enlaces directos más abajo. Revocar la autorización impide accesos futuros, pero no borra las descargas existentes. Eliminar las copias locales no modifica los originales en Google Drive, OneDrive, Dropbox ni en un servidor conectado.",
      ],
    },
    {
      title: "¿Puedo desactivar las búsquedas externas de información de libros?",
      paragraphs: ["La obtención automática de información de la serie está activada de forma predeterminada. Puedes desactivarla en los ajustes de Kava antes de conectar una biblioteca o en cualquier momento después. Si está activada, los títulos de las bibliotecas conectadas pueden enviarse a MangaUpdates para obtener información y portadas. La opción de buscar con títulos alternativos también puede enviar títulos a Wikipedia; esa opción está desactivada de forma predeterminada. Al vincular manualmente puedes buscar en MangaUpdates u Open Library, y las búsquedas que solicites se realizarán aunque la función automática esté desactivada. Las versiones anteriores de Kava usan AniList en lugar de MangaUpdates. Consulta la política de privacidad para más detalles."],
    },
    {
      title: "¿Qué debo incluir en una solicitud de soporte?",
      paragraphs: ["Incluye la versión de Kava, el modelo del dispositivo, la versión del sistema operativo, el servicio afectado, los pasos para reproducir el problema y el error mostrado. En problemas con archivos ayudan el formato y el tamaño aproximado; en problemas con servidores, la versión del software del servidor. En capturas de pantalla o registros, oculta direcciones de correo, contraseñas, códigos de inicio de sesión, API Keys, tokens, ID de archivos, rutas privadas, direcciones de servidor y URL de descarga temporales. No necesitas enviar tus libros ni dar acceso a tu cuenta en la nube."],
    },
    {
      title: "Solicitudes de privacidad",
      paragraphs: ["Usa el correo de soporte que aparece abajo para preguntas de privacidad o para solicitar el acceso, la corrección o la eliminación de la correspondencia de soporte. Para gestionar los datos que guarda un servidor o servicio en la nube conectado, usa sus ajustes o contacta con su operador. No existe una cuenta de Kava aparte que eliminar. Eliminar datos locales, revocar el acceso a la nube y borrar correos de soporte son acciones independientes."],
    },
  ],
  contactLabel: "Contacto con el desarrollador, Chan Kim",
  contactNote: "El enlace de correo abre tu app de correo. También puedes copiar la dirección y escribir directamente.",
  permissionsLabel: "Gestionar permisos en la nube",
  permissionLinks: {
    google: "Gestionar las conexiones de la cuenta de Google",
    microsoft: "Gestionar los permisos de apps de la cuenta de Microsoft",
    dropbox: "Gestionar las apps conectadas de Dropbox",
  },
  languageLabel: "Idioma",
};
