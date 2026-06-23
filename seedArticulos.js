// seedArticulos.js — Ejecutar desde la carpeta Backend con: node seedArticulos.js
require('dotenv').config();
const mongoose = require('mongoose');

const MONGO_URI = process.env.MONGO_URI || process.env.MONGODB_URI || process.env.DB_URI;

// ── Schema minimo compatible con tu modelo ──────────────────────────────────
const articuloSchema = new mongoose.Schema({
  titulo:        String,
  descripcion:   String,
  categoria:     String,
  precioBase:    Number,
  tipoCobro:     String,
  partido:       String,
  localidad:     String,
  ofreceServicio: Boolean,
  precioServicio: Number,
  estado:        String,
  vendedor:      mongoose.Schema.Types.ObjectId,
}, { timestamps: true });

const usuarioSchema = new mongoose.Schema({
  nombre: String, apellido: String, email: String,
}, { strict: false });

const Articulo = mongoose.models.Articulo || mongoose.model('Articulo', articuloSchema);
const Usuario  = mongoose.models.Usuario  || mongoose.model('Usuario', usuarioSchema);

const articulos = [
  // HERRAMIENTAS
  { titulo:'Taladro Percutor Bosch 750W', descripcion:'Taladro percutor profesional ideal para mamposteria, madera y metal. Incluye set de mechas. Perfecto estado.', categoria:'Herramientas', precioBase:4500, tipoCobro:'por dia', partido:'San Isidro', localidad:'Martinez', estado:'disponible' },
  { titulo:'Amoladora Angular Makita 9"', descripcion:'Amoladora 2400W con disco de corte y desbaste incluidos. Usada 3 veces, como nueva.', categoria:'Herramientas', precioBase:3800, tipoCobro:'por dia', partido:'Lomas de Zamora', localidad:'Banfield', estado:'disponible' },
  { titulo:'Sierra Circular DeWalt 7 1/4"', descripcion:'Sierra circular con guia laser, hoja de 24 dientes incluida. Cortes perfectos en madera y machimbre.', categoria:'Herramientas', precioBase:5500, tipoCobro:'por dia', partido:'Tres de Febrero', localidad:'Ciudadela', estado:'disponible' },
  { titulo:'Compresor de Aire 50L Stanley', descripcion:'Compresor 2HP con tanque de 50 litros. Ideal para pintura, neumaticos y herramientas de aire. Incluye manguera.', categoria:'Herramientas', precioBase:7000, tipoCobro:'por dia', partido:'La Matanza', localidad:'Ramos Mejia', estado:'disponible' },
  { titulo:'Motosierra Stihl MS 180', descripcion:'Motosierra profesional para poda y corte de troncos. Cadena nueva, aceite incluido. Entrega con funda.', categoria:'Herramientas', precioBase:8500, tipoCobro:'por dia', partido:'Vicente Lopez', localidad:'Florida', estado:'disponible' },
  { titulo:'Nivel Laser Bosch GLL 3-80', descripcion:'Nivel laser de 3 lineas con alcance de 30m. Incluye tripode y maletin. Perfecto para instalaciones.', categoria:'Herramientas', precioBase:3200, tipoCobro:'por dia', partido:'Palermo', localidad:'Palermo', estado:'disponible' },
  { titulo:'Andamio Tubular 2 cuerpos', descripcion:'Andamio de aluminio de 2 cuerpos, altura 4 metros. Incluye ruedas con freno y barandas de seguridad.', categoria:'Herramientas', precioBase:6000, tipoCobro:'por dia', partido:'Lanus', localidad:'Lanus Este', estado:'disponible' },
  { titulo:'Rotomartillo Hilti TE 7', descripcion:'Rotomartillo profesional para perforacion en hormigon y piedra. Potencia 1010W. Set de brocas incluido.', categoria:'Herramientas', precioBase:5200, tipoCobro:'por dia', partido:'Belgrano', localidad:'Belgrano', estado:'disponible' },
  { titulo:'Hidrolavadora Karcher K5', descripcion:'Hidrolavadora de alta presion 145 bar. Ideal para autos, patios, fachadas. Incluye lanza y boquilla rotativa.', categoria:'Herramientas', precioBase:4200, tipoCobro:'por dia', partido:'Quilmes', localidad:'Quilmes Centro', estado:'disponible' },
  { titulo:'Pulidora de Piso Profesional', descripcion:'Pulidora electrica para pisos de marmol, granito y madera. 1500W, con discos de distintas granulometrías incluidos.', categoria:'Herramientas', precioBase:9000, tipoCobro:'por dia', partido:'Caballito', localidad:'Caballito', estado:'disponible' },
  { titulo:'Cortadora de Ceramica 600mm', descripcion:'Cortadora manual de ceramica hasta 600mm. Cortes rectos y diagonales. Para obras y remodelaciones.', categoria:'Herramientas', precioBase:2800, tipoCobro:'por dia', partido:'Avellaneda', localidad:'Avellaneda', estado:'disponible' },
  { titulo:'Mezcladora de Cemento 130L', descripcion:'Hormigonera electrica 130 litros, 800W. Para mezclas de cemento, yeso y mortero. Ideal para construccion.', categoria:'Herramientas', precioBase:6500, tipoCobro:'por dia', partido:'Moron', localida:'Moron', localidad:'Moron', estado:'disponible' },

  // CAMARAS
  { titulo:'Camara Sony Alpha A7 III', descripcion:'Camara mirrorless full frame 24.2MP. Incluye lente 28-70mm, 2 baterias, cargador y maletin. Perfecta para eventos y retratos.', categoria:'Camaras', precioBase:15000, tipoCobro:'por dia', partido:'Palermo', localidad:'Palermo Soho', estado:'disponible' },
  { titulo:'Camara Canon EOS R5', descripcion:'Canon R5 45MP 8K video. Con lente RF 24-105mm f/4. Kit completo para producciones profesionales.', categoria:'Camaras', precioBase:22000, tipoCobro:'por dia', partido:'Recoleta', localidad:'Recoleta', estado:'disponible' },
  { titulo:'Drone DJI Mini 3 Pro', descripcion:'Drone con camara 4K/60fps, autonomia 34 min. Ideal para inmobiliarias, eventos y contenido para redes. Incluye control y 3 baterias.', categoria:'Camaras', precioBase:18000, tipoCobro:'por dia', partido:'San Telmo', localidad:'San Telmo', estado:'disponible' },
  { titulo:'Lente Canon 70-200mm f/2.8L', descripcion:'Teleobjetivo profesional para Canon EF. Perfecto para deportes, fauna y eventos. Capuchon y filtro UV incluidos.', categoria:'Camaras', precioBase:8000, tipoCobro:'por dia', partido:'Belgrano', localidad:'Belgrano R', estado:'disponible' },
  { titulo:'GoPro Hero 12 Black', descripcion:'Camara de accion 5.3K, waterproof. Incluye monturas para casco, pecho y manubrio. Perfecta para deportes extremos.', categoria:'Camaras', precioBase:6500, tipoCobro:'por dia', partido:'San Isidro', localidad:'Acassuso', estado:'disponible' },
  { titulo:'Iluminacion LED Softbox Kit', descripcion:'Kit de 2 softbox LED bicolor 600W. Ideal para fotografia de producto, retratos y video en estudio. Con bolso de transporte.', categoria:'Camaras', precioBase:4500, tipoCobro:'por dia', partido:'Villa Crespo', localidad:'Villa Crespo', estado:'disponible' },

  // GENERADORES Y ELECTRICIDAD
  { titulo:'Generador Electrico 5KW', descripcion:'Generador a nafta 5000W monofasico. Ideal para obras, eventos y cortes de luz. Arranque electrico, tanque 25L.', categoria:'Herramientas', precioBase:12000, tipoCobro:'por dia', partido:'La Boca', localidad:'La Boca', estado:'disponible' },
  { titulo:'Generador Inverter Honda 2KW', descripcion:'Generador silencioso 2000W, ideal para camping, eventos y uso domestico. Muy bajo nivel de ruido.', categoria:'Herramientas', precioBase:8000, tipoCobro:'por dia', partido:'Nunez', localidad:'Nunez', estado:'disponible' },

  // JARDINERIA
  { titulo:'Cortacesped a Nafta 18"', descripcion:'Cortacesped con motor Briggs & Stratton 6HP. Corte regulable en 5 alturas. Para jardines hasta 1000m2.', categoria:'Jardineria', precioBase:3500, tipoCobro:'por dia', partido:'Pilar', localidad:'Pilar', estado:'disponible' },
  { titulo:'Bordeadora Electrica 1200W', descripcion:'Bordeadora con hilo de nylon para bordes de cesped y caminos. Cabezal rotante, facil manejo.', categoria:'Jardineria', precioBase:2200, tipoCobro:'por dia', partido:'Tigre', localidad:'Ricardo Rojas', estado:'disponible' },
  { titulo:'Mochila Fumigadora 20L', descripcion:'Mochila fumigadora manual 20 litros para herbicidas e insecticidas. Con lanza telescopica y boquilla regulable.', categoria:'Jardineria', precioBase:1800, tipoCobro:'por dia', partido:'Ezeiza', localidad:'Ezeiza', estado:'disponible' },

  // CONSTRUCCION
  { titulo:'Escalera Telescopica 6m', descripcion:'Escalera de aluminio telescopica hasta 6 metros. Pesa 8kg, capacidad 150kg. Ideal para trabajos en altura.', categoria:'Herramientas', precioBase:2500, tipoCobro:'por dia', partido:'Caballito', localidad:'Caballito', estado:'disponible' },
  { titulo:'Carretilla de Obra', descripcion:'Carretilla con rueda inflable y bandeja de 80L. Reforzada para uso intensivo en obras. Capacidad 200kg.', categoria:'Herramientas', precioBase:1500, tipoCobro:'por dia', partido:'Mataderos', localidad:'Mataderos', estado:'disponible' },
  { titulo:'Vibrador de Hormigon', descripcion:'Vibrador de inmersion para hormigon, aguja 38mm. Elimina burbujas de aire y compacta la mezcla. Con manguera 6m.', categoria:'Herramientas', precioBase:4000, tipoCobro:'por dia', partido:'Flores', localidad:'Flores', estado:'disponible' },
];

async function seed() {
  try {
    if (!MONGO_URI) {
      // Intentar leer el .env manualmente
      const fs = require('fs');
      const path = require('path');
      const envPath = path.join(__dirname, '.env');
      if (fs.existsSync(envPath)) {
        const envContent = fs.readFileSync(envPath, 'utf8');
        console.log('Contenido del .env:', envContent);
      }
      throw new Error('No se encontro MONGO_URI en el .env. Variables disponibles: ' + Object.keys(process.env).filter(k => k.includes('MONGO') || k.includes('DB')).join(', '));
    }

    console.log('Conectando a MongoDB...');
    await mongoose.connect(MONGO_URI);
    console.log('Conectado!');

    // Buscar un usuario existente para asignar como vendedor
    const usuarioExistente = await Usuario.findOne();
    const vendedorId = usuarioExistente?._id;

    if (vendedorId) {
      console.log(`Usando vendedor: ${usuarioExistente.nombre} (${vendedorId})`);
    } else {
      console.log('No hay usuarios, los articulos se crean sin vendedor asignado');
    }

    // Limpiar articulos anteriores (opcional)
    const countAntes = await Articulo.countDocuments();
    console.log(`Articulos existentes: ${countAntes}`);

    // Insertar todos
    const docs = articulos.map(a => ({ ...a, vendedor: vendedorId || undefined }));
    const resultado = await Articulo.insertMany(docs, { ordered: false });
    console.log(`\n✅ ${resultado.length} articulos cargados exitosamente!`);

    // Verificar
    const total = await Articulo.countDocuments();
    console.log(`Total en base de datos: ${total} articulos`);

  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await mongoose.disconnect();
    console.log('Desconectado de MongoDB');
  }
}

seed();
