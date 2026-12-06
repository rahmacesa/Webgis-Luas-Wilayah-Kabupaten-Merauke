var wms_layers = [];

var lyr_EsriWorldStreetMap_0 = new ol.layer.Tile({
  title: "Esri World Street Map",
  opacity: 1.0,
  source: new ol.source.XYZ({
    attributions: " ",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
  }),
});

var format_DESAKEL_MERAUKE_1 = new ol.format.GeoJSON();
var features_DESAKEL_MERAUKE_1 = format_DESAKEL_MERAUKE_1.readFeatures(json_DESAKEL_MERAUKE_1, { dataProjection: "EPSG:4326", featureProjection: "EPSG:3857" });
var jsonSource_DESAKEL_MERAUKE_1 = new ol.source.Vector({
  attributions: " ",
});
jsonSource_DESAKEL_MERAUKE_1.addFeatures(features_DESAKEL_MERAUKE_1);
var lyr_DESAKEL_MERAUKE_1 = new ol.layer.Vector({
  declutter: false,
  source: jsonSource_DESAKEL_MERAUKE_1,
  style: style_DESAKEL_MERAUKE_1,
  popuplayertitle: "",
  interactive: true,
  title: '<img src="styles/legend/DESAKEL_MERAUKE_1.png" /> Batas Kampung',
});

var format_AdmDistrik_Merauke_2 = new ol.format.GeoJSON();
var features_AdmDistrik_Merauke_2 = format_AdmDistrik_Merauke_2.readFeatures(json_AdmDistrik_Merauke_2, { dataProjection: "EPSG:4326", featureProjection: "EPSG:3857" });
var jsonSource_AdmDistrik_Merauke_2 = new ol.source.Vector({
  attributions: " ",
});
jsonSource_AdmDistrik_Merauke_2.addFeatures(features_AdmDistrik_Merauke_2);
var lyr_AdmDistrik_Merauke_2 = new ol.layer.Vector({
  declutter: false,
  source: jsonSource_AdmDistrik_Merauke_2,
  style: style_AdmDistrik_Merauke_2,
  popuplayertitle: "",
  interactive: true,
  title:
    'Luas Wilayah Distrik (km²)<br />\
    <img src="styles/legend/AdmDistrik_Merauke_2_0.png" /> 358 - 1157<br />\
    <img src="styles/legend/AdmDistrik_Merauke_2_1.png" /> 1157 - 1787<br />\
    <img src="styles/legend/AdmDistrik_Merauke_2_2.png" /> 1787 - 2283<br />\
    <img src="styles/legend/AdmDistrik_Merauke_2_3.png" /> 2283 - 2978<br />\
    <img src="styles/legend/AdmDistrik_Merauke_2_4.png" /> 2978 - 4285<br />',
});

var format_Jalan_2024_3 = new ol.format.GeoJSON();
var features_Jalan_2024_3 = format_Jalan_2024_3.readFeatures(json_Jalan_2024_3, { dataProjection: "EPSG:4326", featureProjection: "EPSG:3857" });
var jsonSource_Jalan_2024_3 = new ol.source.Vector({
  attributions: " ",
});
jsonSource_Jalan_2024_3.addFeatures(features_Jalan_2024_3);
var lyr_Jalan_2024_3 = new ol.layer.Vector({
  declutter: false,
  source: jsonSource_Jalan_2024_3,
  style: style_Jalan_2024_3,
  popuplayertitle: "Jaringan Jalan",
  interactive: false,
  title: '<img src="styles/legend/Jalan_2024_3.png" /> Jalan_2024',
});

lyr_EsriWorldStreetMap_0.setVisible(true);
lyr_DESAKEL_MERAUKE_1.setVisible(true);
lyr_AdmDistrik_Merauke_2.setVisible(true);
lyr_Jalan_2024_3.setVisible(false);

var layersList = [lyr_EsriWorldStreetMap_0, lyr_DESAKEL_MERAUKE_1, lyr_AdmDistrik_Merauke_2, lyr_Jalan_2024_3];

lyr_DESAKEL_MERAUKE_1.set("fieldAliases", {
  NAMOBJ: "Kampung",
  FCODE: "FCODE",
  REMARK: "REMARK",
  METADATA: "METADATA",
  SRS_ID: "SRS_ID",
  KDBBPS: "KDBBPS",
  KDCBPS: "KDCBPS",
  KDCPUM: "KDCPUM",
  KDEBPS: "KDEBPS",
  KDEPUM: "KDEPUM",
  KDPBPS: "KDPBPS",
  KDPKAB: "KDPKAB",
  KDPPUM: "KDPPUM",
  LUASWH: "Luas Kampung (km²)",
  TIPADM: "TIPADM",
  WADMKC: "Distrik",
  WADMKD: "WADMKD",
  WADMKK: "Kabupaten",
  WADMPR: "Provinsi",
  WIADKC: "WIADKC",
  WIADKK: "WIADKK",
  WIADPR: "WIADPR",
  WIADKD: "WIADKD",
  UUPP: "UUPP",
  Shape_Leng: "Shape_Leng",
  Shape_Area: "Shape_Area",
});

lyr_AdmDistrik_Merauke_2.set("fieldAliases", {
  WADMKC: "Distrik",
  LUAS_KM2: "Luas Wilayah (km²)",
});

lyr_Jalan_2024_3.set("fieldAliases", {
  osm_id: "osm_id",
  code: "code",
  fclass: "fclass",
  name: "name",
  ref: "ref",
  oneway: "oneway",
  maxspeed: "maxspeed",
  layer: "layer",
  bridge: "bridge",
  tunnel: "tunnel",
});

lyr_DESAKEL_MERAUKE_1.set("fieldImages", {
  NAMOBJ: "",
  FCODE: "",
  REMARK: "",
  METADATA: "",
  SRS_ID: "",
  KDBBPS: "",
  KDCBPS: "",
  KDCPUM: "",
  KDEBPS: "",
  KDEPUM: "",
  KDPBPS: "",
  KDPKAB: "",
  KDPPUM: "",
  LUASWH: "",
  TIPADM: "",
  WADMKC: "",
  WADMKD: "",
  WADMKK: "",
  WADMPR: "",
  WIADKC: "",
  WIADKK: "",
  WIADPR: "",
  WIADKD: "",
  UUPP: "",
  Shape_Leng: "",
  Shape_Area: "",
});

lyr_AdmDistrik_Merauke_2.set("fieldImages", {
  WADMKC: "TextEdit",
  LUAS_KM2: "TextEdit",
});

lyr_Jalan_2024_3.set("fieldImages", {
  osm_id: "",
  code: "",
  fclass: "",
  name: "",
  ref: "",
  oneway: "",
  maxspeed: "",
  layer: "",
  bridge: "",
  tunnel: "",
});

lyr_DESAKEL_MERAUKE_1.set("fieldLabels", {
  NAMOBJ: "inline label - always visible",
  FCODE: "hidden field",
  REMARK: "hidden field",
  METADATA: "hidden field",
  SRS_ID: "hidden field",
  KDBBPS: "hidden field",
  KDCBPS: "hidden field",
  KDCPUM: "hidden field",
  KDEBPS: "hidden field",
  KDEPUM: "hidden field",
  KDPBPS: "hidden field",
  KDPKAB: "hidden field",
  KDPPUM: "hidden field",
  LUASWH: "hidden field",
  TIPADM: "hidden field",
  WADMKC: "inline label - always visible",
  WADMKD: "hidden field",
  WADMKK: "inline label - always visible",
  WADMPR: "inline label - always visible",
  WIADKC: "hidden field",
  WIADKK: "hidden field",
  WIADPR: "hidden field",
  WIADKD: "hidden field",
  UUPP: "hidden field",
  Shape_Leng: "hidden field",
  Shape_Area: "hidden field",
});

lyr_AdmDistrik_Merauke_2.set("fieldLabels", {
  WADMKC: "inline label - always visible",
  LUAS_KM2: "inline label - always visible",
});

lyr_Jalan_2024_3.set("fieldLabels", {
  osm_id: "hidden field",
  code: "hidden field",
  fclass: "hidden field",
  name: "hidden field",
  ref: "hidden field",
  oneway: "hidden field",
  maxspeed: "hidden field",
  layer: "hidden field",
  bridge: "hidden field",
  tunnel: "hidden field",
});

lyr_Jalan_2024_3.on("precompose", function (evt) {
  evt.context.globalCompositeOperation = "normal";
});
