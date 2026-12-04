var wms_layers = [];


        var lyr_EsriWorldStreetMap_0 = new ol.layer.Tile({
            'title': 'Esri World Street Map',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_DESAKEL_MERAUKE_1 = new ol.format.GeoJSON();
var features_DESAKEL_MERAUKE_1 = format_DESAKEL_MERAUKE_1.readFeatures(json_DESAKEL_MERAUKE_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DESAKEL_MERAUKE_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DESAKEL_MERAUKE_1.addFeatures(features_DESAKEL_MERAUKE_1);
var lyr_DESAKEL_MERAUKE_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DESAKEL_MERAUKE_1, 
                style: style_DESAKEL_MERAUKE_1,
                popuplayertitle: 'DESAKEL_MERAUKE',
                interactive: true,
                title: '<img src="styles/legend/DESAKEL_MERAUKE_1.png" /> DESAKEL_MERAUKE'
            });
var format_AdmDistrik_Merauke_2 = new ol.format.GeoJSON();
var features_AdmDistrik_Merauke_2 = format_AdmDistrik_Merauke_2.readFeatures(json_AdmDistrik_Merauke_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AdmDistrik_Merauke_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AdmDistrik_Merauke_2.addFeatures(features_AdmDistrik_Merauke_2);
var lyr_AdmDistrik_Merauke_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AdmDistrik_Merauke_2, 
                style: style_AdmDistrik_Merauke_2,
                popuplayertitle: 'AdmDistrik_Merauke',
                interactive: true,
    title: 'AdmDistrik_Merauke<br />\
    <img src="styles/legend/AdmDistrik_Merauke_2_0.png" /> 358 - 1157<br />\
    <img src="styles/legend/AdmDistrik_Merauke_2_1.png" /> 1157 - 1787<br />\
    <img src="styles/legend/AdmDistrik_Merauke_2_2.png" /> 1787 - 2283<br />\
    <img src="styles/legend/AdmDistrik_Merauke_2_3.png" /> 2283 - 2978<br />\
    <img src="styles/legend/AdmDistrik_Merauke_2_4.png" /> 2978 - 4285<br />' });
var format_Jalan_2024_3 = new ol.format.GeoJSON();
var features_Jalan_2024_3 = format_Jalan_2024_3.readFeatures(json_Jalan_2024_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jalan_2024_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jalan_2024_3.addFeatures(features_Jalan_2024_3);
var lyr_Jalan_2024_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jalan_2024_3, 
                style: style_Jalan_2024_3,
                popuplayertitle: 'Jalan_2024',
                interactive: true,
                title: '<img src="styles/legend/Jalan_2024_3.png" /> Jalan_2024'
            });

lyr_EsriWorldStreetMap_0.setVisible(true);lyr_DESAKEL_MERAUKE_1.setVisible(true);lyr_AdmDistrik_Merauke_2.setVisible(true);lyr_Jalan_2024_3.setVisible(false);
var layersList = [lyr_EsriWorldStreetMap_0,lyr_DESAKEL_MERAUKE_1,lyr_AdmDistrik_Merauke_2,lyr_Jalan_2024_3];
lyr_DESAKEL_MERAUKE_1.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_AdmDistrik_Merauke_2.set('fieldAliases', {'WADMKC': 'WADMKC', 'LUAS_KM2': 'LUAS_KM2', });
lyr_Jalan_2024_3.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'ref': 'ref', 'oneway': 'oneway', 'maxspeed': 'maxspeed', 'layer': 'layer', 'bridge': 'bridge', 'tunnel': 'tunnel', });
lyr_DESAKEL_MERAUKE_1.set('fieldImages', {'NAMOBJ': '', 'FCODE': '', 'REMARK': '', 'METADATA': '', 'SRS_ID': '', 'KDBBPS': '', 'KDCBPS': '', 'KDCPUM': '', 'KDEBPS': '', 'KDEPUM': '', 'KDPBPS': '', 'KDPKAB': '', 'KDPPUM': '', 'LUASWH': '', 'TIPADM': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', 'WIADKC': '', 'WIADKK': '', 'WIADPR': '', 'WIADKD': '', 'UUPP': '', 'Shape_Leng': '', 'Shape_Area': '', });
lyr_AdmDistrik_Merauke_2.set('fieldImages', {'WADMKC': 'TextEdit', 'LUAS_KM2': 'TextEdit', });
lyr_Jalan_2024_3.set('fieldImages', {'osm_id': '', 'code': '', 'fclass': '', 'name': '', 'ref': '', 'oneway': '', 'maxspeed': '', 'layer': '', 'bridge': '', 'tunnel': '', });
lyr_DESAKEL_MERAUKE_1.set('fieldLabels', {'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_AdmDistrik_Merauke_2.set('fieldLabels', {'WADMKC': 'no label', 'LUAS_KM2': 'no label', });
lyr_Jalan_2024_3.set('fieldLabels', {'osm_id': 'header label - visible with data', 'code': 'no label', 'fclass': 'header label - visible with data', 'name': 'no label', 'ref': 'no label', 'oneway': 'no label', 'maxspeed': 'no label', 'layer': 'no label', 'bridge': 'no label', 'tunnel': 'no label', });
lyr_Jalan_2024_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});