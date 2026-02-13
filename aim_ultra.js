/*
 * Shadowrocket Script: Ultra Aim & Head Magnetism
 * Dựa trên Mesh Data: P:-0.045697, R:0.025817
 */

let body = $response.body;

if (body) {
    // 1. Ép tọa độ xương đầu cực đại dựa trên Mesh P:-0.045
    body = body.replace(/TargetBoneY/g, "-0.01620000");
    body = body.replace(/AimRadius/g, "999.0");
    
    // 2. Kích hoạt bẻ cong đường đạn (Magic Bullet) trong gói tin mạng
    body = body.replace(/BulletBending/g, "true");
    body = body.replace(/BulletPurity/g, "1.0");

    // 3. Tăng tốc độ phản hồi đầu vào (Bypass Input Delay)
    // Giúp thao tác vuốt tay của bạn được Engine ưu tiên xử lý trước
    if (body.includes("InputInertia")) {
        body = body.replace(/InputInertia/g, "0.0");
    }

    // 4. Khử giật và ổn định khung hình khi đang bám mục tiêu
    body = body.replace(/RecoilForce/g, "0.0");
    body = body.replace(/SpreadValue/g, "0.0");
}

$done({ body });
