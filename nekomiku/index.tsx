import definePlugin from "@utils/types";

let buddyEl: HTMLDivElement | null = null;

export default definePlugin({
    name: "nekomiku",
    description: "its rather nice to have a small miku with cat ears to entertain you indefinitely on the corner of your screen.",
    authors: [{ name: "hassledhansel / gratedgretel", id: 0n }],

    start() {
        nekoEl = document.createElement("div");
        Object.assign(nekoEl.style, {
            position: "fixed",
            bottom: "20px",
            right: "20px",
            width: "180px",
            height: "180px",
            backgroundImage: 'url("https://i.pinimg.com/originals/e2/45/27/e24527408cab572eb4a5adc8aec3afb5.gif")',
            backgroundSize: "contain",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "bottom right",
            zIndex: "9999",
            cursor: "grab",
            userSelect: "none",
        });

        let isDragging = false;
        let offsetX = 0;
        let offsetY = 0;

        nekoEl.onpointerdown = (e: PointerEvent) => {
            if (!nekoEl) return;
            isDragging = true;
            const rect = nekoEl.getBoundingClientRect();
            nekoEl.style.bottom = "auto";
            nekoEl.style.right = "auto";
            nekoEl.style.left = `${rect.left}px`;
            nekoEl.style.top = `${rect.top}px`;
            nekoEl.style.cursor = "grabbing";
            offsetX = e.clientX - rect.left;
            offsetY = e.clientY - rect.top;
            nekoEl.setPointerCapture(e.pointerId);
        };

        nekoEl.onpointermove = (e: PointerEvent) => {
            if (!isDragging || !buddyEl) return;
            nekoEl.style.left = `${e.clientX - offsetX}px`;
            nekoEl.style.top = `${e.clientY - offsetY}px`;
        };

        nekoEl.onpointerup = (e: PointerEvent) => {
            if (!nekoEl) return;
            isDragging = false;
            nekoEl.style.cursor = "grab";
            nekoEl.releasePointerCapture(e.pointerId);
        };

        document.body.appendChild(nekoEl);
    },

    stop() {
        nekoEl?.remove();
        nekoEl = null;
    }
});
