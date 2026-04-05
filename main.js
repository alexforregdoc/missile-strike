import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

const map = new maplibregl.Map({
    container: 'map',
    style: 'https://tiles.stadiamaps.com/styles/outdoors.json',
    center: [2.3522, 48.8566],
    zoom: 5,
    pitch: 60
});

map.on('load', () => {
    map.addSource('dem', {
        type: 'raster-dem',
        url: 'https://tiles.stadiamaps.com/data/terrain/{z}/{x}/{y}.webp',
        tileSize: 256
    });
    map.setTerrain({ source: 'dem', exaggeration: 1.5 });
});

map.on('click', (e) => {
    const target = [e.lngLat.lng, e.lngLat.lat];
    const targetPoint = map.project(target);

    // Красная линия
    const line = document.createElement('div');
    line.style.position = 'fixed';
    line.style.left = targetPoint.x + 'px';
    line.style.top = '0px';
    line.style.width = '2px';
    line.style.height = '0px';
    line.style.backgroundColor = 'red';
    line.style.zIndex = '999';
    line.style.transform = 'translateX(-50%)';
    document.body.appendChild(line);

    const startTime = Date.now();
    const duration = 400;

    function animate() {
        const progress = Math.min(1, (Date.now() - startTime) / duration);
        line.style.height = (targetPoint.y * progress) + 'px';

        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            line.remove();

            // Взрыв
            const boom = document.createElement('div');
            boom.style.position = 'fixed';
            boom.style.left = (targetPoint.x - 25) + 'px';
            boom.style.top = (targetPoint.y - 25) + 'px';
            boom.style.width = '50px';
            boom.style.height = '50px';
            boom.style.borderRadius = '50%';
            boom.style.background = 'radial-gradient(circle, orange, red)';
            boom.style.zIndex = '1000';
            boom.style.animation = 'explode 0.4s ease-out forwards';
            document.body.appendChild(boom);

            setTimeout(() => boom.remove(), 400);
        }
    }

    requestAnimationFrame(animate);
});

const style = document.createElement('style');
style.textContent = `
    @keyframes explode {
        0% { transform: scale(0.2); opacity: 1; }
        100% { transform: scale(1.5); opacity: 0; }
    }
`;
document.head.appendChild(style);