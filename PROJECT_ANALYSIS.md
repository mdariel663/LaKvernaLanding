# Análisis Completo del Proyecto LaKverna

## Estado Actual del Desarrollo

**Última actualización:** 2026-02-15
**Versión:** 1.0-alpha
**Estado:** Funcional pero requiere hardening para producción

---

## 1. ARQUITECTURA GENERAL

### 1.1 Stack Tecnológico Completo

| Capa | Tecnología | Versión | Estado |
|------|-----------|---------|--------|
| **Lenguaje** | Kotlin | 2.3.0 | ✅ Estable |
| **UI Framework** | Jetpack Compose | BOM 2024.04.01 | ✅ Funcional |
| **Backend** | Supabase | 3.3.0 | ✅ Conectado |
| **Database Local** | Room | 2.6.1 | ✅ Operativa |
| **DI** | Koin | 3.5.6 | ✅ Configurado |
| **Imágenes** | Coil | 2.5.0 | ✅ Recién agregado |
| **Auth** | Supabase Auth | 3.3.0 | ✅ Funcional |
| **Storage** | Supabase Storage | 3.3.0 | ✅ Configurado |

### 1.2 Patrones de Diseño Implementados

```
┌─────────────────────────────────────────────────────────────┐
│                        UI LAYER                              │
│  Activities (Legacy)  +  Composables (Compose)              │
└──────────────────────┬──────────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────────┐
│                     VIEW MODEL                               │
│  StateFlow → UI State  +  Business Logic                   │
└──────────────────────┬──────────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────────┐
│                   REPOSITORY LAYER                           │
│  OfflineFirstRepository  →  Remote/Local DataSources        │
└──────────────────────┬──────────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────────┐
│                    DATA SOURCES                              │
│  SupabaseRemoteDataSource  +  Room Local                    │
└─────────────────────────────────────────────────────────────┘
```

---

## 2. FUNCIONALIDADES POR ESTADO
📚 LA KVERNA — DOCUMENTACIÓN DE PANTALLAS PENDIENTES + TODOS + MODIFICACIONES DB
*Actualizado: 2026-02-15*
*Versión: 1.0-alpha → 1.0-beta*

🧭 1. RESUMEN DE FUNCIONALIDADES PENDIENTES (CRÍTICAS)
Basado en TODOS.txt, PROJECT_ANALYSIS.md y nuestra puta visión de negocio, esto es lo que falta para tener una app completa, segura y que genere ingresos:

Prioridad	Feature	Estado	Impacto
🔴 ALTA	Chat en tiempo real (Realtime)	✅ Implementado	UX de mierda
🔴 ALTA	Verificación de usuarios + categorías sensibles	❌ No implementado	Monetización cero
🔴 ALTA	Editar perfil (completo)	✅ Implementado	Usurios sin control
🟡 MEDIA	Sincronización de favoritos entre dispositivos	⚠️ Parcial	Favoritos locales
🟡 MEDIA	Pantalla de mis listings (gestión)	✅ Implementado	Vendedores sin poder
🟡 MEDIA	Sistema de reputación completo (transacciones + reseñas)	❌ No	Confianza nula
🟡 MEDIA	Reportes de usuarios/listings	✅ Implementado	Moderación cero
🟢 BAJA	Cache de imágenes offline	❌ No	Datos móviles drenados
📱 2. PANTALLAS FALTANTES — ESPECIFICACIÓN UI/UX
2.1 🧾 Pantalla: Mis Listings (Gestión de anuncios propios)
Ruta sugerida: Perfil → Mis Listings
Propósito: Que el vendedor pueda ver, editar, ocultar, eliminar y ver estadísticas de sus anuncios.

Elementos UI:

Tabs: Activos / Vendidos / Ocultos / Expirados

Cada tarjeta muestra: título, precio, estado (badge), vistas, ofertas pendientes.

Botones: Editar (lápiz), Ocultar/Mostrar, Eliminar, Ver ofertas.

Indicador de reputación del vendedor (estrella/badge).

Paginación o scroll infinito.

Acciones:

Editar → navega a CreateListingScreen con datos precargados.

Ocultar → cambia estado a hidden en DB.

Eliminar → soft delete o borrado físico.

2.2 🔐 Pantalla: Verificación Premium / Niveles de Acceso
Ruta sugerida: Perfil → Verificar cuenta / Modal al intentar acceder a categoría sensible
Propósito: Permitir al usuario subir documentos, pagar y alcanzar niveles TRUSTED / PREMIUM.

Niveles:

NONE (0): Registrado, sin verificar.

BASIC (1): Email + teléfono verificados.

TRUSTED (2): BASIC + documento de identidad (revisión manual/automática).

PREMIUM (3): TRUSTED + pago único o suscripción.

UI:

Cards con cada nivel, requisitos y beneficios.

Botón “Verificarme ahora” → flujo de subida de foto/selfie + pago (si aplica).

Barra de progreso de verificación.

Beneficios por nivel:

BASIC: Publicar en categorías normales.

TRUSTED: Ver y publicar en categorías sensibles.

PREMIUM: Contactar vendedores sensibles, destacar anuncios, comisión reducida.

2.3 🏷️ Pantalla: Categorías Sensibles — Modo Explícito
No es una pantalla aparte, es un switch global o filtro activable.

Dos enfoques (implementar el que más cuadre):

A) Candado en categoría:

Las categorías con is_sensitive = true se muestran normalmente pero con icono de candado.

Al hacer clic: Si el usuario no tiene nivel TRUSTED/PREMIUM, muestra modal de upgrade.

Si ya tiene nivel, entra y ve los listings sin restricción.

B) Modo Kverna (botón calavera ☠️):

Botón flotante en Home que activa/desactiva el “Modo Kverna”.

Al activarlo, cambia acento a rojo intenso y aparecen listings sensibles mezclados.

Se guarda preferencia en DataStore.

Recomendación: Opción A (más directa, menos polémica visualmente, más control de acceso).

2.4 ⭐ Pantalla: Detalle de Transacción / Calificación
Ruta sugerida: Al marcar un chat como “completado” o desde el perfil del usuario.
Propósito: Calificar al comprador/vendedor después de una transacción, alimentar reputación.

UI:

Rating de 1 a 5 estrellas.

Comentario opcional.

Botón “Enviar calificación”.

Backend:

Inserta en tabla transactions con buyer_rating/seller_rating.

Trigger actualiza reputation_score en profiles.

2.5 📬 Pantalla: Reportes (Usuarios/Listings)
Ruta sugerida: Desde el menú de opciones de un listing o perfil de usuario.
Propósito: Permitir a los usuarios reportar contenido inapropiado, scam, etc.

UI:

Modal con selección de motivo: “Estafa”, “Contenido ofensivo”, “Categoría incorrecta”, “Otro”.

Campo de texto para detalles.

Botón “Enviar reporte”.

Backend:

Inserta en tabla reports.

2.6 ❤️ Pantalla: Favoritos sincronizados
Ruta sugerida: Bottom nav → Favoritos (reemplazando Search, según TODO).
Propósito: Mostrar listings guardados por el usuario, sincronizados entre dispositivos.

UI:

Grid/lista de tarjetas igual a Home.

Botón para eliminar de favoritos.

Sincronización con Supabase (tabla favorites).

DB nueva:

sql
CREATE TABLE public.favorites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  listing_id UUID REFERENCES public.listings(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, listing_id)
);
📋 3. TODO LIST DETALLADO (por pantalla y feature)
✅ 3.1 CHAT REALTIME (IMPLEMENTADO)
- ✅ SupabaseChatService.kt: subscribeToMessages() usando postgresChangeFlow<>
- ✅ ChatDetailViewModel.kt: Suscripción y actualización de mensajes en tiempo real
- ✅ ChatListViewModel.kt: Suscripción a nuevos chats y actualizaciones
- ✅ REALTIME_SETUP.md: Documentación completa

❌ 3.2 VERIFICACIÓN Y CATEGORÍAS SENSIBLES (DB + UI)
DB: Agregar columna verification_level INT a profiles (0,1,2,3).

sql
ALTER TABLE public.profiles ADD COLUMN verification_level INT DEFAULT 0;
DB: Agregar columna required_verification_level INT a categories (nivel mínimo para ver/ publicar).

sql
ALTER TABLE public.categories ADD COLUMN required_verification_level INT DEFAULT 0;
UPDATE public.categories SET required_verification_level = 2 WHERE is_sensitive = true;
DB: Agregar tabla verification_requests para administrar solicitudes.

sql
CREATE TABLE public.verification_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  requested_level INT NOT NULL,
  document_urls TEXT[],
  status TEXT DEFAULT 'pending', -- pending, approved, rejected
  reviewed_by UUID REFERENCES public.profiles(id),
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
UI: Pantalla de niveles de verificación con beneficios y botón de solicitud.

UI: En la creación de listing, filtrar categorías según nivel del usuario (no mostrar las que no puede usar).

UI: En listado de categorías, mostrar candado y tooltip “Requiere verificación”.

Backend: Endpoint (función Edge o RPC) para procesar pago y aprobar verificación.

RLS: Políticas para que solo usuarios con nivel suficiente vean/inserten en categorías sensibles.

✅ 3.3 EDITAR PERFIL (IMPLEMENTADO)
- ✅ ProfileActivity: Botón para cambiar avatar con selector de imágenes
- ✅ ProfileViewModel.uploadAvatar(): Sube imagen a Supabase Storage
- ✅ SupabaseProfileService.uploadAvatar(): Implementación de subida
- ✅ AuthManager.updatePassword(): Cambio de contraseña
- ✅ SupabaseAuthService.updatePassword(): Implementación de cambio de contraseña
- ✅ ForgotPasswordDialog.kt: Recuperación de contraseña por email

❌ 3.4 FAVORITOS SINCRONIZADOS (IMPLEMENTADO)
- ✅ DB: Tabla favorites creada en database.sql
- ✅ Room: FavoriteEntity y FavoriteDao implementados
- ✅ SupabaseFavoritesService: getUserFavorites, addFavorite, removeFavorite, syncFavorites
- ✅ UI: Botón de corazón en ListingCard
- ✅ UI: FavoritesScreen
- ⚠️ Sincronización automática: Pendiente de probar entre dispositivos

🟡 3.5 MIS LISTINGS (GESTIÓN)
UI: Pantalla MyListingsScreen con tabs y lista de anuncios del usuario.

ViewModel: Obtener listings del usuario con seller_id = auth.uid().

Acciones: Editar, ocultar, eliminar (cambiar estado en DB).

Estadísticas: Mostrar vistas, ofertas pendientes (contar chats relacionados).

🟡 3.6 SISTEMA DE REPUTACIÓN / TRANSACCIONES
UI: Al finalizar un chat, botón “Marcar como completado” -> navega a RateTransactionScreen.

DB: Insertar en transactions con calificaciones.

Trigger: Ya existe update_user_reputation(), verificar que funcione.

UI: Mostrar puntuación y nivel de reputación en perfil público.

✅ 3.7 REPORTES (IMPLEMENTADO)
- ✅ DB: ReportEntity y ReportDao en Room Database (versión 4)
- ✅ Repository: ReportRepository con métodos CRUD
- ✅ UI: ReportDialog con motivos predefinidos y descripción opcional
- ✅ UI: Botón de reporte en ListingDetailScreen (solo para no-propietarios)
- ✅ Koin: Inyección de ReportRepository

✅ 3.5 MIS LISTINGS (IMPLEMENTADO)
- ✅ UI: MyListingsScreen con tabs (Activos/Vendidos/Ocultos)
- ✅ ViewModel: MyListingsViewModel con métodos de gestión
- ✅ Repository: OfflineFirstListingRepository.getListingsBySeller() y updateListingStatus()
- ✅ Activity: MyListingsActivity con diálogo de edición integrado
- ✅ Navegación: Botón en ProfileScreen → MyListingsActivity
- ✅ Acciones: Editar, Eliminar, Mostrar/Ocultar

🟢 3.6 SISTEMA DE REPUTACIÓN / TRANSACCIONES

Enviar notificaciones cuando:

Nuevo mensaje en chat (usuario offline).

Oferta recibida/aceptada.

Listing vendido.

Verificación aprobada.

🟢 3.9 CACHE DE IMÁGENES OFFLINE
Configurar Coil con diskCache() y memoryCache().

Política de expiración: 7 días.

Modo ahorro de datos: cargar imágenes de baja resolución en conexión móvil.

6.3 Para cache de imágenes con Coil:
kotlin
// Ya tienes coil, solo configurar disk cache
val imageLoader = ImageLoader.Builder(context)
    .memoryCachePolicy(CachePolicy.ENABLED)
    .memoryCache {
        MemoryCache.Builder(context)
            .maxSizePercent(0.25)
            .build()
    }
    .diskCachePolicy(CachePolicy.ENABLED)
    .diskCache {
        DiskCache.Builder()
            .directory(context.cacheDir.resolve("image_cache"))
            .maxSizeBytes(50 * 1024 * 1024) // 50MB
            .build()
    }
    .build()


## 8. RESUMEN EJECUTIVO

**Estado General:** 🟢 **Funcional - Lista para Beta**

**Fortalezas:**
- Arquitectura moderna y escalable (MVVM + Repository)
- UI bien diseñada con Compose (Material 3)
- Sistema offline-first funcional
- Base de datos PostgreSQL robusta
- Chat en tiempo real implementado (Supabase Realtime)
- Sistema de favoritos sincronizado entre dispositivos
- Perfil de usuario completo (cambio de contraseña, avatar)
- Publicación de listings con imágenes

**Implementado Recientemente:**
- ✅ Chat Realtime con Supabase
- ✅ Cambio de contraseña
- ✅ Cambio de foto de perfil
- ✅ Subida de imágenes en listings
- ✅ Paginación de mensajes en chat
- ✅ Recuperación de contraseña por email
- ✅ Sincronización de favoritos

**Por Implementar:**
- Verificación de usuarios y categorías sensibles
- Sistema de reputación y transacciones
- Push notifications
- Cache de imágenes offline


1. Colores principales:
   - Fondo oscuro: #121212 (Background)
   - Superficie: #1E1E1E (Surface)
   - Rojo pirata: #B71C1C (PirateRed/Secondary)
   - Negro sigiloso: #0D0D0D (StealthBlack)
   - Texto: #E0E0E0 (OnBackground)
   - Oro pirata: #D4AF37 (PirateGold)
2. Estilo:
   - Tema oscuro siempre (clandestino/discreto)
   - Tarjetas con fondo Surface
   - Inputs con fondo InputBackground (#2A2A2A)
   - Botones con color PirateRed
   - Formas redondeadas (8-16dp)
3. Características:
   - Logo con ícono de pirata/calavera
   - Enfoque en privacidad y seguridad
   - Mensaje de "Conexión Segura"
   - Aspecto "underground" o discreto
4. Componentes personalizados:
   - LaKvernaTextField
   - LaKvernaButton
   - Tarjetas con elevación
6:09 AM

**Documento generado:** 2026-02-12
**Última actualización:** 2026-02-15
**Mantenedor:** Equipo de Desarrollo LaKverna
**Próxima revisión:** Cuando se completen items críticos de seguridad
