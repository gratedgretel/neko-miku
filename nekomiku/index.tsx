import definePlugin from "@utils/types";

let nekomikuEl: HTMLDivElement | null = null;

export default definePlugin({
    name: "nekomiku",
    description: "its rather nice to have a small miku with cat ears to entertain you indefinitely on the corner of your screen.",
    authors: [{ name: "hassledhansel / gratedgretel", id: 197007859n }],

    start() {
        document.getElementById("nekomiku-overlay")?.remove();

        const el = document.createElement("div");
        el.id = "nekomiku-overlay";

        let currentSize = 180;
        const minSize = 60;
        const maxSize = 600;

        Object.assign(el.style, {
            position: "fixed",
            bottom: "20px",
            right: "20px",
            width: `${currentSize}px`,
            height: `${currentSize}px`,
            backgroundImage: 'url("https://i.pinimg.com/originals/e2/45/27/e24527408cab572eb4a5adc8aec3afb5.gif")',
            backgroundSize: "contain",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "bottom right",
            zIndex: "9999",
            cursor: "grab",
            userSelect: "none",
            touchAction: "none"
        });

        let isDragging = false;
        let offsetX = 0;
        let offsetY = 0;

        el.onpointerdown = (e: PointerEvent) => {
            isDragging = true;
            const rect = el.getBoundingClientRect();
            el.style.bottom = "auto";
            el.style.right = "auto";
            el.style.left = `${rect.left}px`;
            el.style.top = `${rect.top}px`;
            el.style.cursor = "grabbing";
            offsetX = e.clientX - rect.left;
            offsetY = e.clientY - rect.top;
            el.setPointerCapture(e.pointerId);
        };

        el.onpointermove = (e: PointerEvent) => {
            if (!isDragging) return;
            el.style.left = `${e.clientX - offsetX}px`;
            el.style.top = `${e.clientY - offsetY}px`;
        };

        el.onpointerup = (e: PointerEvent) => {
            isDragging = false;
            el.style.cursor = "grab";
            if (el.hasPointerCapture(e.pointerId)) {
                el.releasePointerCapture(e.pointerId);
            }
        };

        el.addEventListener("wheel", (e: WheelEvent) => {
            e.preventDefault();
            e.stopPropagation();

            const step = e.deltaY < 0 ? 15 : -15;
            currentSize = Math.min(maxSize, Math.max(minSize, currentSize + step));

            el.style.width = `${currentSize}px`;
            el.style.height = `${currentSize}px`;
        }, { passive: false });

        (document.body || document.documentElement).appendChild(el);
        nekomikuEl = el;
    },

    stop() {
        nekomikuEl?.remove();
        document.getElementById("nekomiku-overlay")?.remove();
        nekomikuEl = null;
    }
});
