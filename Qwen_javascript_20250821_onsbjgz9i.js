// بيانات الملف الشخصي
let userProfile = {
    name: "اسم المستخدم",
    username: "user_name",
    bio: "مرحباً! هذا هو ملفي الشخصي. أشارك هنا مغامراتي وإبداعاتي.",
    avatar: "https://i.pravatar.cc/150?u=currentuser"
};

// بيانات المنشورات
let posts = [
  {
    username: "سارة",
    image: "https://source.unsplash.com/random/600x600/?nature,landscape",
    likes: 12,
    caption: "رحلة إلى الجبل 🏔️ مناظر طبيعية خلابة!",
    comments: 3,
    time: "قبل 2 ساعة",
    isLiked: false
  },
  {
    username: "أحمد",
    image: "https://source.unsplash.com/random/600x600/?city,architecture",
    likes: 8,
    caption: "حياة المدينة 🌆 دائمًا هناك شيء جديد لاستكشافه.",
    comments: 1,
    time: "قبل 5 ساعة",
    isLiked: false
  },
  {
    username: "ليلى",
    image: "https://source.unsplash.com/random/600x600/?food,cooking",
    likes: 25,
    caption: "أكلة اليوم! 😋 من تجربتي الأولى في المطبخ.",
    comments: 7,
    time: "قبل يوم",
    isLiked: false
  },
  {
    username: userProfile.username,
    image: "https://source.unsplash.com/random/600x600/?art,painting",
    likes: 5,
    caption: "لوحة جديدة انتهيت منها! 🎨 ما رأيكم؟",
    comments: 2,
    time: "الآن",
    isLiked: false
  },
  {
    username: userProfile.username,
    image: "https://source.unsplash.com/random/600x600/?travel,mountains",
    likes: 15,
    caption: "ذكريات من رحلتي الأخيرة! ✈️",
    comments: 4,
    time: "قبل أسبوع",
    isLiked: false
  }
];

// فتح وإغلاق نموذج النشر
function openModal() {
  document.getElementById("post-modal").style.display = "flex";
}
function closeModal() {
  document.getElementById("post-modal").style.display = "none";
}

// إضافة منشور جديد
function addPost() {
  const username = document.getElementById("post-username").value.trim();
  const imageUrl = document.getElementById("post-image").value.trim();
  const caption = document.getElementById("post-caption").value.trim();
  if (!imageUrl) {
    showMessageBox("يرجى إدخال رابط صورة صالح.");
    return;
  }
  if (!imageUrl.startsWith("http") && !imageUrl.startsWith("https")) {
    showMessageBox("رابط الصورة غير صالح. يرجى إدخال رابط يبدأ بـ http أو https.");
    return;
  }
  const newPost = {
    username: username || userProfile.username,
    image: imageUrl,
    likes: 0,
    caption: caption,
    comments: 0,
    time: "الآن",
    isLiked: false
  };
  posts.unshift(newPost);
  renderAllPosts();
  closeModal();
  clearForm();
  updateProfilePostsCount();
}

function clearForm() {
  document.getElementById("post-username").value = userProfile.username;
  document.getElementById("post-image").value = "";
  document.getElementById("post-caption").value = "";
}

// التعامل مع الإعجاب
function toggleLike(button, postId) {
  const postIndex = posts.findIndex(p => p.id === postId);
  if (postIndex === -1) return;
  const post = posts[postIndex];
  if (post.isLiked) {
    post.likes--;
    post.isLiked = false;
  } else {
    post.likes++;
    post.isLiked = true;
  }
  renderAllPosts();
}

// عرض المنشورات في الصفحة الرئيسية
function renderHomePosts() {
  const container = document.getElementById("home-posts-container");
  container.innerHTML = "";
  posts.forEach((post, index) => {
    post.id = post.id || `post-${Date.now()}-${index}`;
    const postEl = document.createElement("div");
    postEl.className = "post";
    const likeButtonClass = post.isLiked ? "like liked" : "like";
    const heartIcon = post.isLiked ? "❤️" : "🤍";
    postEl.innerHTML = `
      <div class="post-header">
        <img src="https://i.pravatar.cc/150?u=${post.username}" onerror="this.onerror=null;this.src='https://placehold.co/40x40/cccccc/333333?text=👤';" alt="${post.username}">
        <div class="post-username">${post.username}</div>
      </div>
      <img src="${post.image}" onerror="this.onerror=null;this.src='https://placehold.co/600x600/eeeeee/333333?text=صورة+غير+متوفرة';" alt="صورة">
      <div class="post-actions">
        <div class="left-buttons">
          <button class="${likeButtonClass}" onclick="toggleLike(this, '${post.id}')">${heartIcon}</button>
          <button class="comment">💬</button>
          <button class="share">✈️</button>
        </div>
        <button class="options">...</button>
      </div>
      <span class="post-likes">${post.likes} إعجاب</span>
      <div class="post-caption"><strong>${post.username}</strong> ${post.caption || ''}</div>
      <div class="post-comments">عرض ${post.comments} تعليق${post.comments !== 1 ? 'ات' : ''}</div>
      <div class="post-time">${post.time}</div>
    `;
    container.appendChild(postEl);
  });
}

// عرض منشورات الملف الشخصي (شبكة الصور)
function renderProfileGridPosts() {
  const container = document.getElementById("profile-posts-container");
  container.innerHTML = "";
  const myPosts = posts.filter(post => post.username === userProfile.username);
  myPosts.forEach((post, index) => {
    const postItemEl = document.createElement("div");
    postItemEl.className = "profile-post-item";
    postItemEl.innerHTML = `
      <img src="${post.image}" onerror="this.onerror=null;this.src='https://placehold.co/300x300/dddddd/333333?text=صورة+غير+متوفرة';" alt="منشور">
    `;
    container.appendChild(postItemEl);
  });
  updateProfilePostsCount();
}

// تحديث عدد المنشورات في الملف الشخصي
function updateProfilePostsCount() {
  const myPostsCount = posts.filter(post => post.username === userProfile.username).length;
  document.getElementById("profile-posts-count").textContent = myPostsCount;
}

// وظيفة لتحديث وعرض بيانات الملف الشخصي
function renderProfilePage() {
  document.getElementById('profile-avatar-display').src = userProfile.avatar;
  document.getElementById('profile-username-display').textContent = userProfile.username;
  document.getElementById('profile-bio-display').textContent = userProfile.bio;
  renderProfileGridPosts();
  document.getElementById('nav-profile-avatar').src = userProfile.avatar;
}

// فتح صفحة تعديل الملف الشخصي
function openEditProfilePage() {
  document.getElementById('edit-profile-avatar-input').src = userProfile.avatar;
  document.getElementById('edit-profile-name').value = userProfile.name;
  document.getElementById('edit-profile-username').value = userProfile.username;
  document.getElementById('edit-profile-bio').value = userProfile.bio;
  showPage('edit-profile');
  document.getElementById('main-header').style.display = 'none';
  document.getElementById('edit-profile-header').style.display = 'flex';
}

// حفظ التغييرات في الملف الشخصي
function saveProfileChanges() {
  userProfile.name = document.getElementById('edit-profile-name').value.trim();
  userProfile.username = document.getElementById('edit-profile-username').value.trim();
  userProfile.bio = document.getElementById('edit-profile-bio').value.trim();
  renderProfilePage();
  showPage('profile');
  document.getElementById('main-header').style.display = 'flex';
  document.getElementById('edit-profile-header').style.display = 'none';
  showMessageBox("تم حفظ التغييرات بنجاح!");
}

// إلغاء التعديلات
function cancelEditProfile() {
  showPage('profile');
  document.getElementById('main-header').style.display = 'flex';
  document.getElementById('edit-profile-header').style.display = 'none';
}

// إعادة عرض جميع المنشورات
function renderAllPosts() {
  renderHomePosts();
}

// التبديل بين الصفحات
function showPage(pageName) {
  const allPages = document.querySelectorAll('.page-content');
  allPages.forEach(page => {
    page.classList.remove('active');
  });
  const targetPage = document.getElementById(`${pageName}-page`);
  if (targetPage) {
    targetPage.classList.add('active');
  }
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.classList.remove('active');
    item.classList.remove('nav-item-glow');
  });
  const activeNavItem = document.getElementById(`nav-${pageName}`);
  if (activeNavItem) {
    activeNavItem.classList.add('active');
    activeNavItem.classList.add('nav-item-glow');
    setTimeout(() => {
      activeNavItem.classList.remove('nav-item-glow');
    }, 200);
  }
  document.getElementById('top-menu-bar').style.display = 'flex';
  document.getElementById('main-header').style.display = 'none';
  document.getElementById('edit-profile-header').style.display = 'none';
  document.getElementById('messages-header').style.display = 'none';
  if (pageName === 'edit-profile') {
    document.getElementById('edit-profile-header').style.display = 'flex';
  } else if (pageName === 'messages') {
    document.getElementById('messages-header').style.display = 'flex';
  } else if (['home', 'search', 'reels', 'shop', 'profile'].includes(pageName)) {
    document.getElementById('main-header').style.display = 'flex';
    if (pageName === 'profile') {
      renderProfilePage();
    } else if (pageName === 'home') {
      renderHomePosts();
    }
  }
}

// رسالة تنبيه
function showMessageBox(message) {
  const messageBox = document.createElement('div');
  messageBox.style.position = 'fixed';
  messageBox.style.top = '50%';
  messageBox.style.left = '50%';
  messageBox.style.transform = 'translate(-50%, -50%)';
  messageBox.style.backgroundColor = 'rgba(0,0,0,0.8)';
  messageBox.style.color = 'white';
  messageBox.style.padding = '20px';
  messageBox.style.borderRadius = '10px';
  messageBox.style.zIndex = '1000';
  messageBox.style.textAlign = 'center';
  messageBox.textContent = message;
  document.body.appendChild(messageBox);
  setTimeout(() => {
    messageBox.remove();
  }, 3000);
}

// تبديل الوضع الليلي
function toggleTheme(initialLoad = true) {
  const body = document.body;
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  let isDarkMode = body.classList.contains('dark-mode');
  if (initialLoad) {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      body.classList.add('dark-mode');
      themeToggleBtn.textContent = '🌙';
    } else {
      body.classList.remove('dark-mode');
      themeToggleBtn.textContent = '🌞';
    }
  } else {
    if (isDarkMode) {
      body.classList.remove('dark-mode');
      themeToggleBtn.textContent = '🌞';
      localStorage.setItem('theme', 'light');
    } else {
      body.classList.add('dark-mode');
      themeToggleBtn.textContent = '🌙';
      localStorage.setItem('theme', 'dark');
    }
  }
}

// تبديل القائمة المتحركة
function toggleAnimatedMenu() {
  const animatedMenu = document.getElementById('animated-menu');
  animatedMenu.classList.toggle('open');
}

// عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
  toggleTheme(true);
  renderAllPosts();
  renderProfilePage();
  showPage('home');
});

// إغلاق النافذة عند النقر خارجها
window.onclick = function(event) {
  const modal = document.getElementById("post-modal");
  const animatedMenu = document.getElementById("animated-menu");
  if (event.target === modal) {
    closeModal();
  }
  if (event.target === animatedMenu) {
    toggleAnimatedMenu();
  }
};