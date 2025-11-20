export const visuals = {
    drawNumberLine(ctx, width, height, type) {
        ctx.clearRect(0, 0, width, height);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.fillStyle = '#ffffff';
        ctx.font = '16px Outfit';
        ctx.textAlign = 'center';

        // Main line
        const y = height / 2;
        ctx.beginPath();
        ctx.moveTo(50, y);
        ctx.lineTo(width - 50, y);
        ctx.stroke();

        // Arrows
        ctx.beginPath();
        ctx.moveTo(50, y);
        ctx.lineTo(60, y - 5);
        ctx.lineTo(60, y + 5);
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(width - 50, y);
        ctx.lineTo(width - 60, y - 5);
        ctx.lineTo(width - 60, y + 5);
        ctx.fill();

        // Ticks
        const steps = 10;
        const stepSize = (width - 100) / steps;

        for (let i = 0; i <= steps; i++) {
            const x = 50 + i * stepSize;
            ctx.beginPath();
            ctx.moveTo(x, y - 5);
            ctx.lineTo(x, y + 5);
            ctx.stroke();

            let label = i - 5; // -5 to 5
            if (type === 'absolute') label = Math.abs(label);
            ctx.fillText(label, x, y + 25);
        }
    },

    drawFractionPie(ctx, width, height, num, den) {
        ctx.clearRect(0, 0, width, height);
        const cx = width / 2;
        const cy = height / 2;
        const radius = Math.min(width, height) / 3;

        // Background circle
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fillStyle = '#333';
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Slices
        const sliceAngle = (Math.PI * 2) / den;
        for (let i = 0; i < num; i++) {
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.arc(cx, cy, radius, i * sliceAngle - Math.PI / 2, (i + 1) * sliceAngle - Math.PI / 2);
            ctx.lineTo(cx, cy);
            ctx.fillStyle = '#ff00ff';
            ctx.fill();
            ctx.stroke();
        }

        // Grid lines for all slices
        for (let i = 0; i < den; i++) {
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + radius * Math.cos(i * sliceAngle - Math.PI / 2), cy + radius * Math.sin(i * sliceAngle - Math.PI / 2));
            ctx.stroke();
        }
    },

    drawEquationScale(ctx, width, height) {
        ctx.clearRect(0, 0, width, height);
        const cx = width / 2;
        const cy = height / 2 + 50;

        // Base
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx - 20, cy + 40);
        ctx.lineTo(cx + 20, cy + 40);
        ctx.closePath();
        ctx.fillStyle = '#888';
        ctx.fill();

        // Beam
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(cx - 100, cy);
        ctx.lineTo(cx + 100, cy);
        ctx.stroke();

        // Pans
        ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.beginPath();
        ctx.arc(cx - 100, cy + 20, 30, 0, Math.PI, false);
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(cx + 100, cy + 20, 30, 0, Math.PI, false);
        ctx.fill();
        ctx.stroke();

        // Text
        ctx.fillStyle = '#fff';
        ctx.font = '20px Outfit';
        ctx.fillText('x + 5', cx - 100, cy - 10);
        ctx.fillText('12', cx + 100, cy - 10);
    },

    drawAreaPolygon(ctx, width, height) {
        ctx.clearRect(0, 0, width, height);
        const cx = width / 2;
        const cy = height / 2;

        ctx.strokeStyle = '#00ff88';
        ctx.lineWidth = 3;
        ctx.fillStyle = 'rgba(0, 255, 136, 0.2)';

        // Trapezoid
        ctx.beginPath();
        ctx.moveTo(cx - 60, cy + 40); // Bottom left
        ctx.lineTo(cx + 60, cy + 40); // Bottom right
        ctx.lineTo(cx + 40, cy - 40); // Top right
        ctx.lineTo(cx - 40, cy - 40); // Top left
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Labels
        ctx.fillStyle = '#fff';
        ctx.font = '16px Outfit';
        ctx.fillText('b1', cx, cy - 50);
        ctx.fillText('b2', cx, cy + 60);

        // Height
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(cx - 40, cy - 40);
        ctx.lineTo(cx - 40, cy + 40);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillText('h', cx - 55, cy);
    },
    drawRatioGroups(ctx, width, height) {
        ctx.clearRect(0, 0, width, height);
        const cx = width / 2;
        const cy = height / 2;

        // Draw 2 Red Circles
        ctx.fillStyle = '#ff4444';
        for (let i = 0; i < 2; i++) {
            ctx.beginPath();
            ctx.arc(cx - 60 + (i * 40), cy, 15, 0, Math.PI * 2);
            ctx.fill();
        }

        // Draw Colon
        ctx.fillStyle = '#fff';
        ctx.font = '30px Outfit';
        ctx.fillText(':', cx, cy + 10);

        // Draw 3 Blue Circles
        ctx.fillStyle = '#4444ff';
        for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            ctx.arc(cx + 30 + (i * 40), cy, 15, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.fillStyle = '#fff';
        ctx.font = '20px Outfit';
        ctx.fillText('2 : 3', cx, cy + 50);
    },

    drawPercentGrid(ctx, width, height) {
        ctx.clearRect(0, 0, width, height);
        const size = 150;
        const startX = (width - size) / 2;
        const startY = (height - size) / 2;
        const cellSize = size / 10;

        ctx.strokeStyle = '#555';
        ctx.lineWidth = 1;

        for (let i = 0; i < 100; i++) {
            const x = startX + (i % 10) * cellSize;
            const y = startY + Math.floor(i / 10) * cellSize;

            ctx.beginPath();
            ctx.rect(x, y, cellSize, cellSize);
            ctx.stroke();

            // Fill 25%
            if (i < 25) {
                ctx.fillStyle = '#00ff88';
                ctx.fill();
            }
        }

        ctx.fillStyle = '#fff';
        ctx.font = '20px Outfit';
        ctx.fillText('25%', width / 2, startY + size + 30);
    },

    drawVolumeCube(ctx, width, height) {
        ctx.clearRect(0, 0, width, height);
        const cx = width / 2;
        const cy = height / 2;
        const s = 60; // size

        ctx.strokeStyle = '#00ffff';
        ctx.lineWidth = 2;

        // Front face
        ctx.strokeRect(cx - s, cy - s, s * 2, s * 2);

        // Back face
        ctx.strokeRect(cx - s + 40, cy - s - 40, s * 2, s * 2);

        // Connecting lines
        ctx.beginPath();
        ctx.moveTo(cx - s, cy - s);
        ctx.lineTo(cx - s + 40, cy - s - 40);

        ctx.moveTo(cx + s, cy - s);
        ctx.lineTo(cx + s + 40, cy - s - 40);

        ctx.moveTo(cx - s, cy + s);
        ctx.lineTo(cx - s + 40, cy + s - 40);

        ctx.moveTo(cx + s, cy + s);
        ctx.lineTo(cx + s + 40, cy + s - 40);
        ctx.stroke();

        ctx.fillStyle = '#fff';
        ctx.font = '16px Outfit';
        ctx.fillText('V = s³', cx + 20, cy + s + 20);
    }
};
