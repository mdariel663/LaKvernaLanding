# LaKverna - Guía de Diseño

## 1. Paleta de Colores

### 1.1 Colores de Fondo
| Nombre | Hexadecimal | Uso |
|--------|-------------|-----|
| Background | `#121212` | Fondo principal de la app |
| Surface | `#1E1E1E` | Tarjetas, diálogos, superficies elevated |
| StealthBlack | `#0D0D0D` | Fondo más oscuro, headers |
| InputBackground | `#2A2A2A` | Campos de texto, inputs |
| ElevatedSurface | `#0D0D0D` | Superficies elevadas (modales) |

### 1.2 Colores de Acento (Tema Pirata)
| Nombre | Hexadecimal | Uso |
|--------|-------------|-----|
| PirateRed | `#B71C1C` | Botones primarios, acciones principales |
| PirateRedDark | `#8B0000` | Estados hover/pressed de rojo |
| PirateRedLight | `#D32F2F` | Rojo más claro para highlights |
| PirateGold | `#D4AF37` | Botones secundarios, acentos premium |
| PirateGoldDark | `#B8941F` | Estados hover/pressed de dorado |
| PirateGoldLight | `#E5C76B` | Versión clara para backgrounds sutiles |

### 1.3 Colores de Texto
| Nombre | Hexadecimal | Uso |
|--------|-------------|-----|
| OnBackground | `#E0E0E0` | Texto principal sobre fondo oscuro |
| OnSurface | `#E0E0E0` | Texto sobre Surface |
| TextSecondary | `#B0B0B0` | Texto secundario, etiquetas |
| TextTertiary | `#808080` | Texto de menor jerarquía |
| OnGoldBackground | `#1A1A1A` | **Texto sobre fondo dorado** |
| OnRedBackground | `#FFFFFF` | **Texto sobre fondo rojo** |

### 1.4 Colores de Estado
| Nombre | Hexadecimal | Significado |
|--------|-------------|-------------|
| SecureGreen | `#00C851` | Verificado, éxito |
| ConditionNewBlue | `#2196F3` | Condición: Nuevo |
| ConditionExcellentGold | `#D4AF37` | Condición: Excelente |
| ConditionMediumOrange | `#FF9800` | Condición: Usado/Regular |
| VisitedPurple | `#9C27B0` | Listings visitados |
| Error | `#CF6679` | Errores, alertas |
| OnError | `#000000` | Texto sobre color de error |

---

## 2. Reglas de Contraste

### 2.1 Combinaciones de Color Obligatorias

| Fondo | Texto | Ratio Mínimo | Ejemplo de Uso |
|-------|-------|--------------|----------------|
| `#121212` (Background) | `#E0E0E0` (OnBackground) | 12.5:1 | Texto principal |
| `#1E1E1E` (Surface) | `#E0E0E0` (OnSurface) | 12.5:1 | Tarjetas, diálogos |
| `#D4AF37` (PirateGold) | `#1A1A1A` (OnGoldBackground) | **7.5:1** | Botones dorados |
| `#B71C1C` (PirateRed) | `#FFFFFF` (OnRedBackground) | **7.5:1** | Botones rojos |
| `#2A2A2A` (InputBackground) | `#E0E0E0` | 10.5:1 | Campos de texto |
| `#D4AF37` (Gold) | `#000000` (Black) | 8.5:1 | Alternativa a OnGold |

### 2.2 Reglas para Botones

```kotlin
// ✅ CORRECTO: Botón dorado con texto oscuro
Button(
    colors = ButtonDefaults.buttonColors(
        containerColor = PirateGold,
        contentColor = Color.Black  // o LaKvernaColors.OnGoldBackground
    )
)

// ❌ INCORRECTO: Botón dorado con texto blanco
Button(
    colors = ButtonDefaults.buttonColors(
        containerColor = PirateGold,
        contentColor = Color.White  //¡Contraste insuficiente!
    )
)

// ✅ CORRECTO: Botón rojo con texto blanco
Button(
    colors = ButtonDefaults.buttonColors(
        containerColor = PirateRed,
        contentColor = Color.White
    )
)
```

### 2.3 Botones Personalizados Disponibles

La app incluye componentes de botón predefinidos en `LaKvernaButtons.kt`:

```kotlin
// Botón dorado (fondo #D4AF37, texto #1A1A1A)
LaKvernaGoldButton(
    text = "Aceptar",
    onClick = { /*...*/ }
)

// Botón rojo (fondo #B71C1C, texto #FFFFFF)
LaKvernaRedButton(
    text = "Eliminar",
    onClick = { /*...*/ }
)

// Botón dorado outline (borde #D4AF37, texto #D4AF37)
LaKvernaGoldOutlinedButton(
    text = "Cancelar",
    onClick = { /*...*/ }
)

// Botón de texto (texto #D4AF37)
LaKvernaTextButton(
    text = "Ver más",
    onClick = { /*...*/ }
)
```

---

## 3. Tipografía

### 3.1 Estilos de Texto
| Estilo | Tamaño | Peso | Uso |
|--------|--------|------|-----|
| Display | 32sp | Bold | Títulos principales |
| Headline | 24sp | SemiBold | Títulos de pantalla |
| Title | 20sp | Medium | Títulos de secciones |
| Body | 16sp | Regular | Texto principal |
| Label | 14sp | Medium | Etiquetas, botones |
| Caption | 12sp | Regular | Texto pequeño |

### 3.2 Jerarquía Visual
1. **Títulos**: Color `#E0E0E0` (OnBackground)
2. **Texto principal**: Color `#E0E0E0`
3. **Texto secundario**: Color `#B0B0B0` (TextSecondary)
4. **Texto terciario**: Color `#808080` (TextTertiary)

---

## 4. Componentes UI

### 4.1 Botones
- **Primario (Rojo)**: `PirateRed` + texto blanco
- **Secundario (Dorado)**: `PirateGold` + texto negro
- **Outline**: Borde `PirateGold` + texto dorado
- **Texto**: Solo texto en `PirateGold`

### 4.2 Tarjetas (ListingCard)
- Fondo: `Surface` (#1E1E1E)
- Borde visitado: `VisitedPurple` (#9C27B0)
- Precio: `PirateGold`
- Condición: Según estado (azul/dorado/naranja)

### 4.3 Campos de Texto
- Fondo: `InputBackground` (#2A2A2A)
- Borde focus: `PirateGold`
- Texto: `OnBackground` (#E0E0E0)
- Placeholder: `TextTertiary` (#808080)

### 4.4 Diálogos
- Fondo: `ElevatedSurface` (#252525)
- Título: `OnSurface` (#E0E0E0)
- Botones: Según jerarquía

### 4.5 Badges
- **Verde**: Verificación exitosa (`SecureGreen`)
- **Dorado**: Premium/Destacado (`PirateGold`)
- **Azul**: Nuevo (`ConditionNewBlue`)
- **Naranja**: Usado (`ConditionMediumOrange`)

---

## 5. Estilos de Componentes

### 5.1 Formas (Shapes)
- Botones: `RoundedCornerShape(12.dp)`
- Tarjetas: `RoundedCornerShape(16.dp)`
- Inputs: `RoundedCornerShape(8.dp)`
- Chips: `RoundedCornerShape(8.dp)`

### 5.2 Elevación
- Tarjetas: `elevation = 2.dp`
- Diálogos: `elevation = 8.dp`
- Botones: Sin elevación (flat)

### 5.3 Espaciado
- Screen padding: `16.dp`
- Card padding: `12.dp`
- Between elements: `8.dp` o `12.dp`
- Button padding: `16.dp horizontal, 12.dp vertical`

---

## 6. Accesibilidad

### 6.1 Checklist de Contraste
- [ ] Todo texto sobre fondo oscuro tiene ratio ≥ 4.5:1
- [ ] Todo texto sobre fondo claro (dorado/rojo) tiene ratio ≥ 4.5:1
- [ ] Iconos tienen contraste suficiente con su fondo
- [ ] Estados disabled tienen opacidad ≤ 50%

### 6.2 Tamaño Mínimo de Touch Target
- Botones: Mínimo `48.dp` de altura
- Iconos clickeables: Mínimo `48.dp`
- Inputs: `48.dp` de altura

---

## 7. Navegación y Estructura

### 7.1 Screens Principales
```
HomeScreen (HomeActivity)
├── SearchBar
├── CategoryFilter
├── ListingGrid
│   └── ListingCard
├── FilterDialog
└── BottomNavigation

ProfileScreen (ProfileActivity)
├── UserInfo
├── WalletSection
├── ListingsSection
├── SettingsSection
└── LogoutButton

ListingDetailScreen (ListingDetailActivity)
├── ImageGallery
├── ListingInfo
├── SellerInfo
├── ActionButtons (Contact/Edit/Delete)
└── OptionsMenu

ChatListScreen (ChatListActivity)
├── ChatItemList
└── EmptyState

ChatDetailScreen (ChatDetailActivity)
├── MessageList
└── MessageInput
```

### 7.2 Flujos de Usuario
- **Autenticación**: LoginScreen → HomeScreen
- **Publicar**: HomeScreen → CreateListingScreen
- **Contactar**: ListingDetailScreen → ChatDetailScreen
- **Pagos**: Various → MonetizationDialogs

---

## 8. Constants de Diseño

### 8.1 Monetización
```kotlin
object MonetizationConstants {
    val PRICE_BUMP_SENSITIVE_USD = 0.99
    val PRICE_FEATURED_LISTING_USD = 1.99
    val PRICE_CONTACT_STANDARD = 0.50
    val PRICE_CONTACT_WITH_DISCOUNT = 0.35
}
```

### 8.2 Verificación
```kotlin
object VerificationConstants {
    val LEVEL_BASIC = 1
    val LEVEL_VERIFIED = 2
    val LEVEL_PREMIUM = 3
}
```

---

*Documento actualizado: 2026-02-15*
*Versión: 2.0*
