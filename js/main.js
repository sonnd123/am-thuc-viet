/* =========================================================
   Mâm cơm Việt – main.js
   1. Dữ liệu món ăn (lấy từ tài liệu của nhóm)
   2. Hiển thị thẻ món ăn + lọc theo miền
   3. Hộp thoại xem chi tiết món
   4. Nút phát âm thanh cỡ lớn
   5. Nút "Chữ to" và phím tắt khi thuyết trình
   ========================================================= */

// ---------- 1. DỮ LIỆU MÓN ĂN ----------
const REGION_NAMES = { bac: "Miền Bắc", trung: "Miền Trung", nam: "Miền Nam" };

const dishes = [
  {
    name: "Bánh chưng",
    regions: ["bac"],
    img: "assets/img/banh-chung.jpg",
    text: "Bánh chưng – gói trọn hồn Tết và sự kiên nhẫn: Vuông vức trong màu xanh mướt của lá dong, bên trong là hạt nếp dẻo quánh ôm lấy đỗ xanh bùi bở và miếng ba chỉ béo mềm sau nhiều giờ canh lửa. Cắt miếng bánh chưng bằng lạt giang, nhìn thớ bánh mịn màng, nghe lòng chùng xuống bình yên – như thấy Tết đang gõ cửa."
  },
  {
    name: "Cao lầu",
    regions: ["trung"],
    img: "assets/img/cao-lau.png",
    text: "Cao lầu là một loại mì màu vàng, dùng kèm với một ít nước dùng (hầm từ xương heo), có thịt xá xíu, tôm, thịt heo, ăn kèm với một số loại rau sống và bánh đa chiên (hoặc nướng). Gọi là cao lầu nên nhiều người cho rằng đây là món ăn của người Hoa nhưng không phải. Thậm chí, người Nhật còn cảm nhận chúng khá giống với mì udon của quốc gia họ nhưng khác nhau về cách chế biến và hương vị món ăn. Sự thật, cao lầu là món ăn của người Việt và nổi tiếng tại khu vực miền Trung."
  },
  {
    name: "Mì Quảng",
    regions: ["trung"],
    img: "assets/img/mi-quang.png",
    text: "Mì Quảng là món ăn đặc sản trứ danh của xứ Quảng (Quảng Nam và Đà Nẵng), nổi tiếng với sợi mì dẹt làm từ bột gạo cùng phần nước dùng đậm đà chan vừa đủ. Món ăn này không chỉ quen thuộc trong bữa sáng hay bữa trưa hằng ngày mà còn là niềm tự hào ẩm thực của người miền Trung."
  },
  {
    name: "Bánh xèo",
    regions: ["trung", "nam"],
    img: "assets/img/banh-xeo.jpg",
    text: "Bánh xèo là món ăn dân dã và quen thuộc trong nền ẩm thực Việt Nam, đặc biệt phổ biến ở miền Trung và miền Nam. Bánh được làm từ bột gạo, kết hợp với nghệ tạo nên màu vàng bắt mắt, bên trong có nhân tôm, thịt, giá đỗ và hành lá. Điểm hấp dẫn của bánh xèo là lớp vỏ vàng giòn, phần nhân thơm ngon, béo ngậy, thường được ăn kèm với rau sống, bánh tráng và nước mắm chua ngọt. Sự hòa quyện giữa nhiều hương vị và nguyên liệu đã tạo nên sức hấp dẫn riêng cho món ăn truyền thống này."
  },
  {
    name: "Cơm tấm",
    regions: ["nam"],
    img: "assets/img/com-tam.jpg",
    text: "Cơm tấm là một trong những món ăn truyền thống nổi tiếng, đặc biệt phổ biến ở miền Nam Việt Nam. Món ăn được chế biến từ những hạt gạo tấm nhỏ, thường ăn kèm với sườn nướng, bì, chả trứng, trứng ốp la và nước mắm chua ngọt. Sự kết hợp giữa hạt cơm mềm, miếng sườn thơm ngon cùng nước mắm đậm đà tạo nên hương vị đặc trưng khó quên. Không chỉ hấp dẫn bởi hương vị, cơm tấm còn là nét đặc sắc trong văn hóa ẩm thực của người Việt."
  },
  {
    name: "Bánh mì",
    regions: ["nam"],
    img: "assets/img/banh-mi.jpg",
    text: "Bánh mì – bản giao hưởng của sự giòn rụm và phóng khoáng: Lớp vỏ mỏng vàng ươm vỡ vụn khi cắn, nhường chỗ cho ruột bông nhẹ thấm đẫm vị béo ngậy của pate, mặn mà của thịt nguội hay chả lụa, chua ngọt giòn sần sật của đồ chua, thêm chút cay nồng của ớt và mùi thơm ngò gai. Ăn một miếng là thấy cả sự linh hoạt, nhanh gọn mà chẳng hề qua loa của người Việt."
  },
  {
    name: "Cá kho tộ",
    regions: ["nam"],
    img: "assets/img/ca-kho-to.png",
    text: "Cá kho tộ là món ăn nổi tiếng với những khúc cá được kho trong nồi đất cùng nước mắm, đường, tiêu, hành, tỏi và nước màu, tạo nên màu nâu cánh gián đẹp mắt cùng hương vị đậm đà, thơm ngon. Cá kho tộ thường được ăn kèm với cơm trắng nóng hổi, không chỉ là món ăn quen thuộc trong bữa cơm gia đình mà còn là nét đặc trưng trong văn hóa ẩm thực của người dân Nam Bộ."
  },
  {
    name: "Hủ tiếu Nam Vang",
    regions: ["nam"],
    img: "assets/img/hu-tieu.png",
    text: "Hủ tiếu Nam Vang là món ăn nổi tiếng có nguồn gốc từ Phnom Penh (Campuchia), được người Hoa sáng tạo và du nhập vào miền Nam Việt Nam, sau đó trở thành món ăn đặc trưng của ẩm thực Nam Bộ. Món ăn hấp dẫn với sợi hủ tiếu dai mềm, nước dùng ngọt thanh được nấu từ xương heo, kết hợp cùng thịt bằm, tôm, trứng cút, gan và các loại rau ăn kèm. Với hương vị đậm đà, thơm ngon và cách chế biến phong phú, hủ tiếu Nam Vang đã trở thành món ăn quen thuộc và được yêu thích ở nhiều vùng miền Việt Nam."
  }
];

const regionLabel = (regions) => regions.map((r) => REGION_NAMES[r]).join(" & ");

// ---------- 2. HIỂN THỊ THẺ MÓN ĂN ----------
const grid = document.getElementById("dishGrid");

dishes.forEach((dish, index) => {
  const card = document.createElement("article");
  card.className = "dish";
  card.dataset.region = dish.regions.join(" ");
  card.innerHTML = `
    <button class="dish-btn" type="button" data-index="${index}">
      <img class="dish-photo" src="${dish.img}" alt="Món ${dish.name}" loading="lazy">
      <span class="dish-body">
        <span class="dish-region">${regionLabel(dish.regions)}</span>
        <span class="dish-name">${dish.name}</span>
        <span class="dish-summary">${dish.text}</span>
        <span class="dish-more">Đọc tiếp</span>
      </span>
    </button>`;
  grid.appendChild(card);
});

// Lọc món ăn theo miền
const filterButtons = document.querySelectorAll(".filter");
const filterStatus = document.getElementById("filterStatus");

function applyFilter(region) {
  let count = 0;
  grid.querySelectorAll(".dish").forEach((card) => {
    const show = region === "all" || card.dataset.region.split(" ").includes(region);
    card.hidden = !show;
    if (show) count++;
  });

  filterButtons.forEach((btn) => {
    const active = btn.dataset.filter === region;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", active);
  });

  const where = region === "all" ? "cả ba miền" : REGION_NAMES[region];
  filterStatus.textContent = `Đang hiển thị ${count} món của ${where}.`;
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => applyFilter(btn.dataset.filter));
});

// Bấm vào một miền ở đầu trang: lọc món và cuộn xuống danh sách
document.querySelectorAll(".region").forEach((btn) => {
  btn.addEventListener("click", () => {
    applyFilter(btn.dataset.filter);
    document.getElementById("mon-an").scrollIntoView();
  });
});

applyFilter("all");

// ---------- 3. HỘP THOẠI CHI TIẾT MÓN ----------
const dialog = document.getElementById("dishDialog");
const dialogImg = document.getElementById("dialogImg");
const dialogRegion = document.getElementById("dialogRegion");
const dialogTitle = document.getElementById("dialogTitle");
const dialogText = document.getElementById("dialogText");
const TONES = { bac: "var(--bac)", trung: "var(--trung)", nam: "var(--nam)" };

grid.addEventListener("click", (event) => {
  const btn = event.target.closest(".dish-btn");
  if (!btn) return;
  const dish = dishes[btn.dataset.index];

  dialogImg.src = dish.img;
  dialogImg.alt = `Món ${dish.name}`;
  dialogRegion.textContent = regionLabel(dish.regions);
  dialog.style.setProperty("--tone", TONES[dish.regions[0]]);
  dialogTitle.textContent = dish.name;
  dialogText.textContent = dish.text;
  dialog.showModal();
});

// Bấm ra ngoài vùng hộp thoại để đóng
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

// ---------- 4. NÚT PHÁT ÂM THANH ----------
const audio = document.getElementById("audioMain");
const audioBtn = document.getElementById("btnAudio");
const audioLabel = audioBtn.querySelector(".play-label");

audioBtn.addEventListener("click", () => {
  if (audio.paused) audio.play();
  else audio.pause();
});

function syncAudioButton() {
  const playing = !audio.paused;
  audioBtn.classList.toggle("is-playing", playing);
  audioLabel.textContent = playing ? "Tạm dừng" : "Phát";
}
audio.addEventListener("play", syncAudioButton);
audio.addEventListener("pause", syncAudioButton);
audio.addEventListener("ended", syncAudioButton);

// Khi bật video thì tự dừng âm thanh (và ngược lại) để không bị chồng tiếng
const video = document.querySelector(".media-frame video");
video.addEventListener("play", () => audio.pause());
audio.addEventListener("play", () => video.pause());

// Nếu mở trang bằng cách bấm đúp file (địa chỉ bắt đầu bằng file://),
// YouTube sẽ chặn video nhúng (lỗi 153). Khi đó thay khung iframe bằng
// ảnh bìa + nút mở video trên YouTube, kèm hướng dẫn chạy đúng cách.
if (location.protocol === "file:") {
  const frame = document.querySelector(".media-frame iframe");
  const id = "AK8NIsD5yks";
  const fallback = document.createElement("div");
  fallback.className = "yt-fallback";
  fallback.innerHTML = `
    <a class="yt-thumb" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">
      <img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="Ảnh bìa video YouTube">
      <span class="yt-play">Xem trên YouTube</span>
    </a>
    <p class="yt-note">
      Trang đang được mở trực tiếp từ file nên YouTube không cho phát trong khung.
      Hãy mở trang bằng file <code>mo-trang-web.bat</code> (hoặc Live Server) để xem ngay trong trang.
    </p>`;
  frame.replaceWith(fallback);
}

// ---------- 5. CHỮ TO + PHÍM TẮT ----------
const textSizeBtn = document.getElementById("btnTextSize");
textSizeBtn.addEventListener("click", () => {
  const on = document.documentElement.classList.toggle("big-text");
  textSizeBtn.setAttribute("aria-pressed", on);
});

// Bấm phím 1–5 để chuyển nhanh giữa các phần khi thuyết trình
const navLinks = document.querySelectorAll(".nav-links a");
document.addEventListener("keydown", (event) => {
  if (dialog.open || event.ctrlKey || event.metaKey || event.altKey) return;
  const tag = event.target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA") return;

  const link = document.querySelector(`.nav-links a[data-key="${event.key}"]`);
  if (link) {
    event.preventDefault();
    document.querySelector(link.getAttribute("href")).scrollIntoView();
  }
});

// Tô sáng mục menu của phần đang xem
const sections = [...navLinks].map((a) => document.querySelector(a.getAttribute("href")));
function markCurrent(id) {
  navLinks.forEach((a) => a.classList.toggle("is-current", a.getAttribute("href") === `#${id}`));
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) markCurrent(entry.target.id);
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((s) => s && observer.observe(s));

// Khi cuộn tới cuối trang thì tô sáng mục cuối cùng (Thành viên)
window.addEventListener("scroll", () => {
  const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
  if (atBottom) markCurrent(sections[sections.length - 1].id);
}, { passive: true });
