import { definePluginSettings } from "@api/Settings";
import definePlugin, { OptionType } from "@utils/types";

let nekomikuEls: HTMLDivElement[] = [];

const DEFAULT_IMAGE = "https://i.pinimg.com/originals/e2/45/27/e24527408cab572eb4a5adc8aec3afb5.gif";

function clearAll() {
    nekomikuEls.forEach(el => el.remove());
    document.querySelectorAll(".nekomiku-overlay").forEach(el => el.remove());
    nekomikuEls = [];
}

function createCharacter(url: string, index: number) {
    const el = document.createElement("div");
    el.className = "nekomiku-overlay";

    let currentSize = 180;
    const minSize = 60;
    const maxSize = 600;

   
    const rightOffset = 20 + (index * 140);

    Object.assign(el.style, {
        position: "fixed",
        bottom: "20px",
        right: `${rightOffset}px`,
        width: `${currentSize}px`,
        height: `${currentSize}px`,
        backgroundImage: `url("${url}")`,
        backgroundSize: "contain",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "bottom right",
        zIndex: `${9999 + index}`,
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
    nekomikuEls.push(el);
}

function spawnAll(rawInput?: string) {
    clearAll();

    const input = (rawInput ?? settings.store.imageUrls ?? "").trim();
    const urls = input
        ? input.split(/[\n,]+/).map(u => u.trim()).filter(Boolean)
        : [DEFAULT_IMAGE];

    const finalUrls = urls.length > 0 ? urls : [DEFAULT_IMAGE];
    finalUrls.forEach((url, index) => createCharacter(url, index));
}

const settings = definePluginSettings({
    imageUrls: {
        type: OptionType.STRING,
        description: "img/gif of your choice if you dont like miku.. (separate multiple urls with commas)",
        default: DEFAULT_IMAGE,
        onChange: (newValue: string) => {
            spawnAll(newValue);
        }
    }
});

export default definePlugin({
    name: "nekomiku",
    description: "its rather nice to have a small miku with cat ears to entertain you indefinitely on the corner of your screen.",
    authors: [{ name: "hassledhansel / gratedgretel", id: 197007859n }],
    settings,

    start() {
        spawnAll();
    },

    stop() {
        clearAll();
    }
});
