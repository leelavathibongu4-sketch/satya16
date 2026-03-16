/**
 * PARTICLES.JS - SATYA COMPUTER SYSTEMS
 * Ultra-Modern 3D Particle Text Engine with Depth Parallax
 */

const canvas = document.getElementById('heroCanvas');
const ctx = canvas.getContext('2d', { willReadFrequently: true });

let particles = [];
let mouse = { x: null, y: null, radius: 150 };
let animationFrame;
let scrollY = window.pageYOffset;

// Global 3D Rotation State
let rotationX = 0;
let rotationY = 0;
const PERSPECTIVE = 600;

function initCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', initCanvas);
window.addEventListener('scroll', () => { scrollY = window.pageYOffset; });

initCanvas();

class Particle {
    constructor(targetX, targetY, delay = 0) {
        // Random starting positions in 3D space
        this.x = (Math.random() - 0.5) * canvas.width * 2;
        this.y = (Math.random() - 0.5) * canvas.height * 2;
        this.z = (Math.random() - 0.5) * 1000;
        
        // Final text position centered on canvas
        this.baseX = targetX - canvas.width / 2;
        this.baseY = targetY - canvas.height / 2;
        this.baseZ = 0;

        this.size = 1.8;
        this.density = (Math.random() * 40) + 10;
        this.opacity = 0;
        this.delay = delay;
        this.active = false;
        
        // Orange and Blue combination
        this.color = Math.random() > 0.5 ? '#FF8A00' : '#0066FF';
    }

    draw(px, py, scale, opacity) {
        const alpha = Math.max(0, Math.min(1, opacity));
        ctx.fillStyle = this.color;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(px, py, this.size * scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
    }

    update() {
        if (this.delay > 0) {
            this.delay--;
            return;
        }
        this.active = true;

        if (this.opacity < 1) this.opacity += 0.02;

        // Apply 3D Rotation to base positions
        let x = this.baseX;
        let y = this.baseY;
        let z = this.baseZ;

        // Rotate Y
        let rx1 = x * Math.cos(rotationY) - z * Math.sin(rotationY);
        let rz1 = x * Math.sin(rotationY) + z * Math.cos(rotationY);
        
        // Rotate X
        let ry2 = y * Math.cos(rotationX) - rz1 * Math.sin(rotationX);
        let rz2 = y * Math.sin(rotationX) + rz1 * Math.cos(rotationX);

        // Mouse Repulsion in 3D
        let dx = (this.x + canvas.width/2) - mouse.x;
        let dy = (this.y + canvas.height/2) - mouse.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < mouse.radius) {
            const force = (mouse.radius - distance) / mouse.radius;
            this.x += (dx / distance) * force * this.density;
            this.y += (dy / distance) * force * this.density;
        }

        // Lerp to target position
        this.x += (rx1 - this.x) * 0.08;
        this.y += (ry2 - this.y) * 0.08;
        this.z += (rz2 - this.z) * 0.08;

        // Project 3D to 2D
        const scale = PERSPECTIVE / (PERSPECTIVE + this.z);
        const px = this.x * scale + canvas.width / 2;
        const py = this.y * scale + canvas.height / 2;
        const pOpacity = scale * this.opacity;

        if (pOpacity > 0.05) {
            this.draw(px, py, scale, pOpacity);
        }
    }
}

function initText() {
    ctx.fillStyle = 'white';
    ctx.font = '900 85px "Barlow Condensed"';
    ctx.textAlign = 'left';
    
    const groups = ["SATYA", "COMPUTER SYSTEMS"];
    particles = [];
    
    // Calculate total width for centering
    let totalWidth = 0;
    groups.forEach((text, i) => {
        totalWidth += ctx.measureText(text).width + (i < groups.length - 1 ? 30 : 0);
    });

    let startX = (canvas.width - totalWidth) / 2;
    let currentXPos = startX;

    groups.forEach((text, index) => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillText(text, currentXPos, canvas.height / 2 + 30);
        
        const textData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const groupDelay = index * 70; // Distinct delay between the two phases

        for (let y = 0; y < canvas.height; y += 4) {
            for (let x = 0; x < canvas.width; x += 4) {
                const alpha = textData.data[(y * canvas.width + x) * 4 + 3];
                if (alpha > 128) {
                    particles.push(new Particle(x, y, groupDelay + Math.random() * 25));
                }
            }
        }
        currentXPos += ctx.measureText(text).width + 30; // Spacing between groups
    });
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Subtle auto-rotation
    rotationY += ( ( (mouse.x - canvas.width/2) / canvas.width ) * 0.2 - rotationY) * 0.05;
    rotationX += ( ( (mouse.y - canvas.height/2) / canvas.height ) * -0.2 - rotationX) * 0.05;

    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
    }
    animationFrame = requestAnimationFrame(animate);
}

window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

setTimeout(() => {
    initText();
    animate();
}, 200);
