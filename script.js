// Animation and Interaction System
class InteractionSystem {
    constructor() {
        this.container = document.querySelector('.container');
        this.balancePoint = document.getElementById('balancePoint');
        this.interactiveLayer = document.querySelector('.interactive-elements');
        this.interactionViz = document.getElementById('interactionViz');
        this.elements = document.querySelectorAll('.element');
        this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        this.init();
    }

    init() {
        if (!this.container) return;

        this.container.classList.add('loading');

        setTimeout(() => {
            this.container.classList.remove('loading');
            this.container.classList.add('loaded');
        }, 500);

        this.setupResonanceEffect();
        this.setupElementInteractions();
        this.setupParallaxEffect();
    }

    isActivationKey(event) {
        return event.key === 'Enter' || event.key === ' ';
    }

    setupResonanceEffect() {
        if (!this.balancePoint) return;

        const activateCenter = () => {
            this.createResonanceEffect();
            this.createInteractionPulse(this.balancePoint);
        };

        this.balancePoint.addEventListener('click', activateCenter);

        this.balancePoint.addEventListener('mouseenter', () => {
            this.createGentleResonance();
        });

        this.balancePoint.addEventListener('keydown', (event) => {
            if (this.isActivationKey(event)) {
                event.preventDefault();
                activateCenter();
            }
        });
    }

    setupElementInteractions() {
        this.elements.forEach((element) => {
            element.addEventListener('click', (event) => {
                event.stopPropagation();
                this.createInteractionPulse(element);
            });

            element.addEventListener('keydown', (event) => {
                if (this.isActivationKey(event)) {
                    event.preventDefault();
                    this.createInteractionPulse(element);
                }
            });
        });
    }

    createResonanceEffect() {
        for (let index = 0; index < 3; index += 1) {
            setTimeout(() => {
                this.createResonanceRing(index);
            }, index * 200);
        }
    }

    createGentleResonance() {
        this.createResonanceRing(0);
    }

    createResonanceRing(delay) {
        if (!this.balancePoint) return;

        const ring = document.createElement('div');
        ring.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            width: 0;
            height: 0;
            border: 1px solid var(--color-copper);
            border-radius: 50%;
            transform: translate(-50%, -50%);
            opacity: 0.6;
            pointer-events: none;
            z-index: 1;
            transition: all 1s cubic-bezier(0.4, 0, 0.2, 1);
        `;

        this.balancePoint.appendChild(ring);

        setTimeout(() => {
            ring.style.width = '300px';
            ring.style.height = '300px';
            ring.style.opacity = '0';
        }, delay);

        setTimeout(() => {
            if (ring.parentNode) {
                ring.parentNode.removeChild(ring);
            }
        }, 1000 + delay);
    }

    setupParallaxEffect() {
        if (!this.interactiveLayer || this.prefersReducedMotion) return;

        document.addEventListener('mousemove', (event) => {
            const { clientX, clientY } = event;
            const { innerWidth, innerHeight } = window;

            const x = (clientX / innerWidth) * 2 - 1;
            const y = (clientY / innerHeight) * 2 - 1;

            const translateX = x * 8;
            const translateY = y * 8;

            this.interactiveLayer.style.transform = `translate(${translateX}px, ${translateY}px)`;
        });
    }

    createInteractionPulse(sourceElement) {
        if (!this.interactionViz || !sourceElement) return;

        const rect = sourceElement.getBoundingClientRect();
        const circle = document.createElement('div');
        circle.className = 'interaction-pulse-circle';
        circle.style.left = `${rect.left + rect.width / 2}px`;
        circle.style.top = `${rect.top + rect.height / 2}px`;
        circle.style.width = '20px';
        circle.style.height = '20px';

        this.interactionViz.appendChild(circle);

        setTimeout(() => {
            if (circle.parentNode) {
                circle.parentNode.removeChild(circle);
            }
        }, 1800);
    }
}

// Color Evolution System
class ColorEvolution {
    constructor() {
        this.interactionCount = 0;
        this.maxInteractions = 10;
        this.setupColorEvolution();
    }

    setupColorEvolution() {
        document.addEventListener('click', () => {
            this.incrementInteraction();
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                this.incrementInteraction();
            }
        });
    }

    incrementInteraction() {
        if (this.interactionCount >= this.maxInteractions) return;
        this.interactionCount += 1;
        this.evolveColors();
    }

    evolveColors() {
        const progress = Math.min(this.interactionCount / this.maxInteractions, 1);

        if (progress > 0.3) {
            document.documentElement.style.setProperty('--color-copper', '#B08560');
        }

        if (progress > 0.6) {
            document.documentElement.style.setProperty('--color-forest-green', '#3A5441');
        }

        if (progress > 0.8) {
            document.documentElement.style.setProperty('--color-golden-yellow', '#D4B88A');
        }
    }
}

// Initialize systems when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const interactionSystem = new InteractionSystem();
    const colorEvolution = new ColorEvolution();

    window.interactionSystem = interactionSystem;
    window.colorEvolution = colorEvolution;

    window.addEventListener('resize', () => {
        document.body.style.overflow = 'hidden';
        document.documentElement.style.overflow = 'hidden';
    });

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    console.log('Website initialized - A space of transition and balance');
});
