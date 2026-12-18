import type { PrivacyContent } from "./types";

export const es: PrivacyContent = {
  metaTitle: "Kava — Política de privacidad",
  description: "Cómo Kava accede a la información de Google Drive, OneDrive, Dropbox y otras bibliotecas de libros, cómo la usa, almacena y comparte, y cómo eliminar datos o revocar el acceso.",
  heading: "Política de privacidad",
  effectiveDateLabel: "Fecha de entrada en vigor:",
  intro: "Kava es un lector para libros que te pertenecen o a los que tienes autorización para acceder. Esta política explica cómo Kava accede a la información de los archivos y las bibliotecas conectadas, cómo la usa, almacena y comparte, y cómo eliminar datos o revocar el acceso. Iniciar sesión en un servicio en la nube no crea una cuenta de Kava.",
  sections: [
    {
      title: "1. Información almacenada en tu dispositivo",
      paragraphs: [
        "Kava almacena en tu dispositivo los datos de conexión, los catálogos de las bibliotecas, las preferencias de la app, el historial de lectura, los favoritos, los metadatos de los libros y las cachés. Los libros importados y los originales descargados se usan para la lectura local. Los formatos compatibles incluyen CBZ, ZIP, CBR, RAR, PDF, EPUB y TXT. Los tokens de autenticación de la nube se guardan en el llavero del dispositivo o los gestionan las herramientas de inicio de sesión del proveedor.",
        "Esta información se usa para conectar tus bibliotecas, mostrar libros, obtener metadatos, restaurar las posiciones de lectura y conservar las preferencias. Kava no opera un servidor propio del desarrollador para almacenar tus archivos de libros ni tu historial de lectura. Kava no usa tus archivos de libros ni tu historial de lectura con fines publicitarios. Los servicios externos que utiliza la app se describen más abajo.",
      ],
    },
    {
      title: "2. Servidores conectados y archivos compartidos",
      paragraphs: ["Kava puede conectarse directamente a las bibliotecas que configures, incluidas Kavita, Komga, OPDS y SMB. Las credenciales y las solicitudes de contenido de la biblioteca se envían al servicio seleccionado. Cuando sea compatible, el progreso de lectura y los favoritos también pueden enviarse a ese servicio. Su operador puede recibir información de conexión, como tu dirección IP. Las políticas del operador del servicio rigen la información que se conserva en él."],
    },
    {
      title: "3. Google Drive",
      paragraphs: [
        "Si Google Drive está disponible en tu versión de Kava, al conectarlo se abre el proceso de inicio de sesión y permisos de Google. Este proceso da a Kava acceso al contenido de tu Drive y no crea una cuenta de Kava. Kava usa identificadores de la cuenta y una dirección de correo electrónico para asociar la conexión con la cuenta de Google correcta.",
        "El permiso solicitado, drive.readonly, permite a Kava ver y descargar archivos de todo tu Google Drive. Dentro de Kava, la biblioteca se limita a la carpeta que elijas y a su contenido compatible. Kava lee los nombres de archivos y carpetas, los identificadores, las relaciones con carpetas superiores, los tipos de archivo, los tamaños, las versiones y la información de cambios para crear y actualizar esa biblioteca. Las portadas y los archivos de libros se descargan en tu dispositivo para explorarlos y leerlos. Kava no usa este permiso para subir, modificar ni eliminar tus archivos originales de Drive, ni para escribir en ellos las posiciones de lectura.",
        "Las solicitudes a Drive van directamente de la app a Google. La información de la biblioteca, los archivos descargados y las posiciones de lectura se conservan en el dispositivo para mostrar la biblioteca y leer sin conexión. Las búsquedas de metadatos por título pueden contactar con los servicios descritos en «Metadatos de libros y búsquedas con títulos alternativos». El desarrollador no recibe tus tokens de Google ni el contenido de los libros de tu Drive a través de un servidor operado por el desarrollador.",
        "Las herramientas y los servicios de inicio de sesión de Google pueden procesar información de la cuenta o del perfil, identificadores de usuario y dispositivo, direcciones IP o ubicación aproximada e información de uso para ofrecer el inicio de sesión, la seguridad y el funcionamiento del servicio, incluidos los análisis del servicio. La política de privacidad de Google se aplica a ese tratamiento. La app no te pide un número de teléfono para conectar Drive.",
        "El uso y la transferencia por parte de Kava de la información recibida de las API de Google cumplirán la Política de Datos de Usuario de los Servicios de API de Google, incluidos los requisitos de Uso Limitado (Limited Use). Los datos de usuario de Google se usan para ofrecer las funciones de biblioteca y lectura aquí descritas, y no se venden, no se usan con fines publicitarios ni se usan para entrenar modelos de IA generalizados.",
      ],
    },
    {
      title: "4. OneDrive",
      paragraphs: [
        "Cuando está disponible, OneDrive conecta una cuenta personal de Microsoft con Kava; no crea una cuenta de Kava. La integración actual está disponible para pruebas en iPhone y iPad, y no incluye cuentas profesionales o educativas, bibliotecas de SharePoint ni el inicio de sesión de OneDrive en Mac. Kava solicita el permiso delegado Files.Read para leer los archivos del usuario que ha iniciado sesión. Este permiso puede abarcar más archivos que la carpeta de biblioteca que elijas; la app muestra los libros compatibles de la carpeta seleccionada.",
        "Kava usa identificadores de la cuenta y la información visible de la cuenta que esté disponible para asociar la conexión con la cuenta de Microsoft correcta. Lee los nombres de archivos y carpetas, los identificadores, las relaciones con carpetas superiores, los tipos, los tamaños, las versiones y los cambios para mantener la biblioteca, y obtiene las portadas y los archivos de libros directamente de Microsoft o de su servicio de distribución de contenido en tu dispositivo. Kava no sube, edita ni elimina los archivos originales de OneDrive, ni escribe en ellos las posiciones de lectura.",
        "La información de autenticación se guarda en un almacenamiento del llavero específico de la app mediante las herramientas de inicio de sesión de Microsoft. Los servicios de inicio de sesión de Microsoft pueden procesar información de la cuenta, del dispositivo, de la red y de diagnóstico para la autenticación, la seguridad y el funcionamiento del servicio, conforme a la declaración de privacidad de Microsoft. El desarrollador no recibe tus tokens de Microsoft ni tus libros de OneDrive a través de un servidor operado por el desarrollador.",
      ],
    },
    {
      title: "5. Dropbox",
      paragraphs: [
        "Cuando está disponible, Dropbox conecta tu biblioteca en la nube existente con Kava; no crea una cuenta de Kava. Kava usa el tipo de acceso Full Dropbox para que puedas elegir una carpeta de biblioteca fuera de una carpeta exclusiva de la app. Los permisos solicitados son account_info.read, files.metadata.read y files.content.read. Permiten leer la información de la cuenta, los metadatos y el contenido de los archivos; Kava no solicita permisos de escritura de archivos. La autorización puede abarcar tu Dropbox más allá de la carpeta seleccionada en Kava. Los espacios de equipo y la administración de equipos de Dropbox Business no están incluidos en la integración actual.",
        "El inicio de sesión de Dropbox abre la página de autorización del proveedor mediante la sesión de autenticación del sistema. Kava usa el identificador de cuenta, la información visible de la cuenta y el identificador del espacio de nombres principal que recibe para mantener separadas las conexiones. Los tokens de acceso y de actualización se guardan en el llavero del dispositivo. Los nombres de archivos y carpetas, los identificadores, las relaciones con carpetas superiores, los tipos, los tamaños, las revisiones y la información de cambios sirven para crear y actualizar la biblioteca elegida. Las portadas y los archivos de libros se obtienen directamente de Dropbox en el dispositivo; no pasan por un servidor operado por el desarrollador. Kava no sube, edita ni elimina los originales de Dropbox, ni escribe en ellos las posiciones de lectura. Dropbox procesa las solicitudes de autorización y de archivos conforme a su propia política de privacidad.",
      ],
    },
    {
      title: "6. Metadatos de libros y búsquedas con títulos alternativos",
      paragraphs: [
        "La obtención automática de metadatos está activada de forma predeterminada y se puede desactivar en los ajustes de la app, incluso antes de conectar una biblioteca en la nube. La obtención automática y la vinculación manual con MangaUpdates pueden enviar a MangaUpdates títulos de libros, términos de búsqueda o identificadores de series de MangaUpdates para obtener información e imágenes de portada. Esto puede incluir títulos procedentes de Google Drive, OneDrive, Dropbox u otra biblioteca conectada. El contenido de los libros, los tokens de autenticación de la nube, las contraseñas y las credenciales de los servidores no se envían a MangaUpdates. Desactivar las búsquedas automáticas no impide una búsqueda manual de metadatos que solicites expresamente.",
        "Si eliges Open Library al vincular un libro, o actualizas un vínculo existente con Open Library, Kava envía tus términos de búsqueda o el identificador de la obra de Open Library a Open Library para obtener información e imágenes de portada. Open Library no se usa para la obtención automática.",
        "Si activas la búsqueda con títulos alternativos, Kava puede enviar el título de un libro a Wikipedia para encontrar un título vinculado en inglés y después buscar en MangaUpdates con ese título. Esta función está desactivada de forma predeterminada y se puede desactivar en los ajustes. MangaUpdates, Open Library, Wikipedia y los servicios de alojamiento de imágenes pueden recibir información de conexión, como tu dirección IP. Las versiones anteriores de Kava usan AniList en lugar de MangaUpdates para estas búsquedas.",
      ],
    },
    {
      title: "7. iCloud, compras y copias de seguridad",
      paragraphs: [
        "Si usas bibliotecas de iCloud o activas la sincronización de bibliotecas, los servicios de iCloud de Apple almacenan los archivos de la biblioteca seleccionada o la información compatible de la biblioteca y el estado de lectura, según la función que elijas. Conectar Google Drive, OneDrive o Dropbox no activa por sí mismo la sincronización de esas bibliotecas remotas entre dispositivos. Kava no incluye sus tokens de autenticación en la sincronización de bibliotecas. La disponibilidad y el tratamiento en iCloud dependen de tu cuenta de Apple y de las políticas de Apple.",
        "Las compras de Kava Pro y su restauración se gestionan a través del App Store de Apple. Kava usa la información sobre los derechos de compra para activar las funciones Pro; el desarrollador no recibe los datos de tu tarjeta de pago. Otros datos locales de la app pueden incluirse en las copias de seguridad del dispositivo según los ajustes del sistema operativo. Los originales descargados para leer se guardan en un directorio de la app marcado como excluido de la copia de seguridad del dispositivo.",
      ],
    },
    {
      title: "8. Conservación, eliminación y revocación del acceso",
      paragraphs: [
        "La información de la biblioteca y el historial de lectura se conservan en tu dispositivo para ofrecer las funciones de la app. Los originales descargados siguen disponibles para leer sin conexión hasta que se eliminen mediante la gestión de descargas o la limpieza de almacenamiento de la app que corresponda. Los libros importados se pueden eliminar desde Gestionar archivos y las cachés de portadas se pueden borrar en Ajustes de caché. Desconectar una biblioteca y eliminar las copias descargadas son acciones independientes.",
        "Elimina una biblioteca en la nube en los ajustes de conexión de Kava. Al eliminar la última conexión de una cuenta se borra su información de inicio de sesión local; las credenciales pueden seguir siendo necesarias mientras otra conexión use esa cuenta. Desconectar una biblioteca no elimina automáticamente las copias descargadas ni revoca la autorización concedida al proveedor. Para revocar esa autorización, quita Kava de las conexiones de terceros de tu cuenta de Google, de los permisos de apps de tu cuenta de Microsoft o de las apps conectadas de Dropbox. Encontrarás los enlaces directos más abajo. La revocación detiene los accesos autorizados futuros, pero no borra las copias ya descargadas en el dispositivo. Elimínalas por separado desde la gestión de descargas de Kava. Eliminar una copia local no modifica el original en Google Drive, OneDrive, Dropbox ni en un servidor conectado.",
        "Al eliminar la app se borran sus archivos locales y preferencias, pero no necesariamente las entradas del llavero, las copias de seguridad ni los datos almacenados en iCloud o en los servicios conectados. Gestiona esas copias desde el servicio correspondiente y los ajustes del sistema operativo. Para los registros del servidor, contacta con su operador. El desarrollador no puede acceder en tu nombre a los archivos de tu dispositivo o de servicios privados, ni eliminarlos.",
      ],
    },
    {
      title: "9. Consultas de soporte y privacidad",
      paragraphs: [
        "Cuando envías un correo de soporte, el desarrollador recibe tu dirección de correo electrónico, tu mensaje y los archivos adjuntos que decidas incluir. Esta información se usa para responder y resolver problemas. El correo lo gestionan el proveedor que hayas elegido y el servicio de Gmail del destinatario. No incluyas contraseñas, códigos de inicio de sesión, API Keys, tokens de autenticación, URL de descarga privadas ni archivos de libros. Enviar una solicitud de soporte no da automáticamente al desarrollador acceso a tu biblioteca en la nube.",
        "Escribe a kavareader@gmail.com si tienes preguntas sobre privacidad o para solicitar el acceso, la corrección o la eliminación de tu correspondencia de soporte. La información de soporte se conserva durante el tiempo necesario para prestar asistencia y se elimina si lo solicitas, salvo que la ley exija conservarla.",
      ],
    },
    {
      title: "10. Servicios externos, sitio web y cambios",
      paragraphs: ["Esta política se aplica a Kava, ofrecida por Chan Kim. Los servicios conectados, Google, Microsoft, Dropbox, Apple, MangaUpdates, Open Library, AniList, Wikipedia y los proveedores de correo electrónico tienen sus propias políticas de privacidad. El proveedor de alojamiento de este sitio web informativo puede procesar información estándar de las solicitudes, como tu dirección IP, para ofrecer y proteger sus páginas. Kava se desarrolla de forma independiente y no está afiliada a Google, Microsoft ni Dropbox. Las conexiones en la nube están en pruebas; su disponibilidad depende de la versión de la app y de la plataforma. Describir aquí una conexión no anuncia ninguna aprobación ni lanzamiento público por parte de su proveedor. Si cambian las prácticas relativas a los datos, se actualizarán esta página y su fecha de entrada en vigor."],
    },
  ],
  referencesLabel: "Enlaces sobre privacidad",
  referenceLinks: {
    googleUserData: "Política de Datos de Usuario de los Servicios de API de Google y Uso Limitado",
    google: "Política de Privacidad de Google",
    microsoft: "Declaración de privacidad de Microsoft",
    dropbox: "Política de privacidad de Dropbox",
  },
};
