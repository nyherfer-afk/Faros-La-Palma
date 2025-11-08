var config = {
    style: 'mapbox://styles/yherfer/cmhq3txbo003g01seh5iu59mg',
    // leave commented to use Mapbox Standard Style
    accessToken: 'pk.eyJ1IjoieWhlcmZlciIsImEiOiJjbWhxM3BubTcwZXIxMnJxejAzMHFnNjlyIn0.MKIyaonngEZu_LWUacSNGQ',
    showMarkers: false,
    markerColor: '#3FB1CE',
    //projection: 'equirectangular',
    //Read more about available projections here
    //https://docs.mapbox.com/mapbox-gl-js/example/projections/
    inset: true,
    insetOptions: {
        markerColor: 'orange'
    },
    insetPosition: 'bottom-right',
    theme: 'dark',
    use3dTerrain: false, //set true for enabling 3D maps.
    auto: false,
    title: 'Faros La Palma',
    subtitle: 'Storymaps de faros de La Palma',
    byline: 'Yanira H&F',
    footer: 'Source: source citations, etc. <br> Created using <a href="https://github.com/mapbox/storytelling" target="_blank">Mapbox Storytelling</a> template.',
    chapters: [
        {
            id: 'slug-style-id',
            alignment: 'left',
            hidden: false,
            title: 'Faro de Punta Lava',
            image: 'https://upload.wikimedia.org/wikipedia/commons/b/b9/Faro_de_Punta_Lava_2014-11.JPG',
            description: 'El faro de Punta Lava o faro de Punta del Moro es un faro situado en Tazacorte, al oeste de la isla de La Palma, en el archipiélago de las Islas Canarias, España. <br> <br> Fue construido bajo el plan de alumbramiento de 1985-1989, por lo que se activó en 1996.',
            location: {
                center: [-17.925653742381872, 28.59670775111896],
                zoom: 10.5,
                pitch: 65,
                bearing: 70
            },
            mapAnimation: 'flyTo',
            rotateAnimation: true,
            callback: '',
            onChapterEnter: [
                // {
                //     layer: 'layer-name',
                //     opacity: 1,
                //     duration: 5000
                // }
            ],
            onChapterExit: [
                // {
                //     layer: 'layer-name',
                //     opacity: 0
                // }
            ]
        },
        {
            id: 'second-identifier',
            alignment: 'right',
            hidden: false,
            title: 'Faro de Fuencaliente',
            image: 'https://upload.wikimedia.org/wikipedia/commons/e/eb/At_La_Palma_2020_247.jpg',
            description: 'El faro de Fuencaliente se encuentra en la punta sur de la isla de La Palma (Canarias, España), en el municipio de Fuencaliente. <br> <br> Se encuentra en el parque natural de Cumbre Vieja y a su alrededor se encuentran las Salinas de Fuencaliente, las playas del Faro de Fuencaliente, la de Echentive y la antigua Fuente Santa.',
            location: {
                center: [-17.843115487484038, 28.45524907669494],
                zoom: 10.5,
                pitch: 60,
                bearing: 55
                // flyTo additional controls-
                // These options control the flight curve, making it move
                // slowly and zoom out almost completely before starting
                // to pan.
                //speed: 2, // make the flying slow
                //curve: 1, // change the speed at which it zooms out
            },
            mapAnimation: 'flyTo',
            rotateAnimation: true,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'third-identifier',
            alignment: 'right',
            hidden: false,
            title: 'Faro de Arenas Blancas',
            image: 'https://upload.wikimedia.org/wikipedia/commons/0/03/Faro_de_Arenas_Blancas_2014-11.JPG',
            description: 'El faro de Arenas Blancas es un faro situado en la playa de Arenas Blancas, a 4 kilómetros al sureste de Lomo Oscuro, en la isla de La Palma, en el archipiélago de las Islas Canarias, España. <br> <br> El faro fue inaugurado en 1992 y cuenta con una arquitectura moderna que contrasta con los de Fuencaliente y Punta Cumplida, encargándose de balizar la costa este de la isla.',
            location: {
                center: [-17.760433499025886, 28.56990607966315],
                zoom: 10.5,
                pitch: 60,
                bearing: -20
            },
            mapAnimation: 'flyTo',
            rotateAnimation: true,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'fourth-chapter',
            alignment: 'left',
            hidden: false,
            title: 'Faro de Punta Cumplida',
            image: 'https://upload.wikimedia.org/wikipedia/commons/e/e9/Faro_de_Punta_Cumplida.jpg',
            description: 'El faro de Punta Cumplida es un faro situado en la localidad de Barlovento, en la isla de La Palma (provincia de Santa Cruz de Tenerife, Canarias, España). <br> <br> Permitidas las obras 1857, empezaron estas 1861 y tardaron hasta la inauguración del faro 1867. 1997 le fue cambiado por primera vez la linterna y se le adjuntó una segunda balconada. La linterna se guardó en la sala de entrada del puerto de Santa Cruz de Tenerife hasta volver 2013 a Barlovento, donde la instalaron en frente del ayuntamiento.',
            location: {
                center: [-17.778050065566, 28.839065300289143],
                zoom: 10.5,
                pitch: 75,
                bearing: -65
            },
            mapAnimation: 'flyTo',
            rotateAnimation: true,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        }
    ]
};
