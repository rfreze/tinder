import { useState, useRef } from "react";

const IDEAS = [
  {
    id: 1,
    author: "Индира М.",
    avatar: "И",
    role: "Продюсер",
    title: "Подкаст о культуре Gen Z",
    desc: "Еженедельный аудио-проект об образе жизни и ценностях молодых людей в России. Ищу ведущего и звукорежиссёра.",
    tags: ["Медиа", "Подкаст", "Gen Z"],
    need: ["Ведущий", "Звукорежиссёр"],
    color: "#EC4899",
    bg: "linear-gradient(135deg, #2D1B69 0%, #6B21A8 100%)",
  },
  {
    id: 2,
    author: "Мария Л.",
    avatar: "М",
    role: "UX-дизайнер",
    title: "Приложение для нетворкинга на конференциях",
    desc: "Мобильное приложение, которое помогает людям на офлайн-мероприятиях находить друг друга по интересам.",
    tags: ["Стартап", "Mobile", "B2C"],
    need: ["iOS Dev", "Backend Dev"],
    color: "#8B5CF6",
    bg: "linear-gradient(135deg, #1E1B4B 0%, #3730A3 100%)",
  },
  {
    id: 3,
    author: "Александра П.",
    avatar: "А",
    role: "Маркетолог",
    title: "Telegram-журнал о молодых художниках",
    desc: "Независимое медиа в Telegram о современном искусстве: интервью, обзоры выставок, открытые студии.",
    tags: ["Арт", "Медиа", "Telegram"],
    need: ["Редактор", "Фотограф"],
    color: "#EC4899",
    bg: "linear-gradient(135deg, #4C1D95 0%, #7C3AED 100%)",
  },
  {
    id: 4,
    author: "Кирилл В.",
    avatar: "К",
    role: "Разработчик",
    title: "No-code платформа для студенческих стартапов",
    desc: "Инструмент, который позволяет студентам за 2 часа собрать MVP без кода. Планируем пилот в 3 университетах.",
    tags: ["EdTech", "No-code", "B2B"],
    need: ["Продуктолог", "Дизайнер"],
    color: "#A78BFA",
    bg: "linear-gradient(135deg, #1E1B4B 0%, #6B21A8 100%)",
  },
  {
    id: 5,
    author: "Соня Р.",
    avatar: "С",
    role: "Музыкант",
    title: "Коллаборация: EP в стиле indie-pop",
    desc: "Хочу записать мини-альбом из 5 треков. Есть мелодии и тексты. Ищу продюсера и клипмейкера.",
    tags: ["Музыка", "Indie", "Творчество"],
    need: ["Продюсер", "Клипмейкер"],
    color: "#F472B6",
    bg: "linear-gradient(135deg, #831843 0%, #9D174D 100%)",
  },
];

const MY_IDEAS = [
  {
    id: 101,
    title: "Creative Tinder",
    desc: "Платформа для поиска команды под идеи через механику свайпа.",
    tags: ["Стартап", "Social", "No-code"],
    need: ["Frontend Dev", "Маркетолог"],
    matches: 7,
    views: 112,
  },
];

const C = {
  bg: "#0F0D1F",
  surface: "#1A1635",
  card: "#231E42",
  border: "#352D5E",
  violet: "#8B5CF6",
  lavender: "#C4B5FD",
  pink: "#EC4899",
  white: "#FFFFFF",
  muted: "#7C7A96",
  green: "#22C55E",
  red: "#EF4444",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: ${C.bg}; font-family: 'DM Sans', sans-serif; color: #fff; }
  .app { max-width: 420px; min-height: 100vh; margin: 0 auto; background: ${C.bg}; display: flex; flex-direction: column; overflow: hidden; }
  .navbar { display: flex; align-items: center; justify-content: space-between; padding: 16px 20px 12px; background: ${C.bg}; position: sticky; top: 0; z-index: 50; }
  .logo { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 20px; color: #fff; }
  .logo span { color: ${C.pink}; }
  .logo-dot { display: inline-block; width: 8px; height: 8px; background: ${C.pink}; border-radius: 50%; margin-left: 3px; animation: pulse 2s infinite; }
  @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(1.3)} }
  .nav-icons { display: flex; gap: 8px; }
  .nav-icon { width: 38px; height: 38px; border-radius: 50%; background: ${C.surface}; border: 1px solid ${C.border}; display: flex; align-items: center; justify-content: center; cursor: pointer; font-size: 16px; transition: all .2s; }
  .nav-icon:hover { border-color: ${C.violet}; }
  .notif-dot { position: relative; }
  .notif-dot::after { content:''; position:absolute; top:0; right:0; width:10px; height:10px; background:${C.pink}; border-radius:50%; border:2px solid ${C.bg}; }
  .tabs { display: flex; padding: 0 20px 12px; gap: 8px; overflow-x: auto; }
  .tabs::-webkit-scrollbar { display: none; }
  .tab { padding: 7px 16px; border-radius: 20px; font-size: 13px; font-weight: 500; cursor: pointer; border: 1.5px solid ${C.border}; color: ${C.muted}; transition: all .2s; white-space: nowrap; }
  .tab.active { background: ${C.pink}; border-color: ${C.pink}; color: #fff; font-weight: 600; }
  .page { flex: 1; overflow-y: auto; padding: 0 20px; padding-bottom: 100px; }
  .page::-webkit-scrollbar { display: none; }
  .stats-bar { display: flex; gap: 10px; margin-bottom: 16px; }
  .stat-chip { flex: 1; background: ${C.surface}; border: 1px solid ${C.border}; border-radius: 14px; padding: 10px 8px; display: flex; flex-direction: column; align-items: center; }
  .stat-num { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 20px; color: ${C.pink}; }
  .stat-lbl { font-size: 10px; color: ${C.muted}; text-align: center; }
  .card-stack { position: relative; height: 420px; margin-bottom: 8px; }
  .idea-card { position: absolute; inset: 0; border-radius: 24px; overflow: hidden; cursor: grab; user-select: none; box-shadow: 0 20px 60px rgba(0,0,0,.5); }
  .idea-card:active { cursor: grabbing; }
  .card-bg { position: absolute; inset: 0; }
  .card-gradient { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,.85) 0%, rgba(0,0,0,.05) 60%); }
  .card-content { position: relative; z-index: 2; padding: 22px; height: 100%; display: flex; flex-direction: column; justify-content: flex-end; }
  .card-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: auto; }
  .author-chip { display: flex; align-items: center; gap: 8px; background: rgba(255,255,255,.15); backdrop-filter: blur(10px); border-radius: 20px; padding: 5px 12px 5px 5px; }
  .avatar { width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 12px; color: #fff; }
  .author-name { font-size: 12px; font-weight: 500; color: #fff; }
  .author-role { font-size: 10px; opacity: .7; color: #fff; }
  .card-badge { background: rgba(255,255,255,.2); backdrop-filter: blur(10px); border-radius: 8px; padding: 5px 10px; font-size: 11px; font-weight: 600; letter-spacing: .5px; text-transform: uppercase; color: #fff; }
  .card-title { font-family: 'Syne', sans-serif; font-size: 22px; font-weight: 700; line-height: 1.25; margin-bottom: 10px; color: #fff; }
  .card-desc { font-size: 13px; opacity: .8; line-height: 1.5; margin-bottom: 14px; color: #fff; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
  .card-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 14px; }
  .tag { padding: 4px 10px; border-radius: 12px; font-size: 11px; font-weight: 500; background: rgba(255,255,255,.15); backdrop-filter: blur(8px); color: #fff; }
  .card-need { background: rgba(255,255,255,.1); border-radius: 12px; padding: 10px 14px; display: flex; align-items: center; gap: 8px; }
  .need-label { font-size: 11px; opacity: .7; color: #fff; }
  .need-roles { display: flex; gap: 6px; flex-wrap: wrap; }
  .need-role { font-size: 11px; font-weight: 600; background: rgba(236,72,153,.4); border-radius: 8px; padding: 2px 8px; color: #fff; }
  .swipe-like { position: absolute; top: 24px; left: 24px; z-index: 10; background: ${C.green}; color: #fff; font-weight: 800; font-size: 16px; padding: 8px 16px; border-radius: 12px; border: 3px solid #fff; transform: rotate(-15deg); opacity: 0; transition: opacity .15s; pointer-events: none; }
  .swipe-nope { position: absolute; top: 24px; right: 24px; z-index: 10; background: ${C.red}; color: #fff; font-weight: 800; font-size: 16px; padding: 8px 16px; border-radius: 12px; border: 3px solid #fff; transform: rotate(15deg); opacity: 0; transition: opacity .15s; pointer-events: none; }
  .showing-like .swipe-like { opacity: 1; }
  .showing-nope .swipe-nope { opacity: 1; }
  .card-back { position: absolute; inset: 0; border-radius: 24px; background: ${C.card}; transform: scale(0.94) translateY(12px); border: 1px solid ${C.border}; z-index: 0; }
  .card-back2 { position: absolute; inset: 0; border-radius: 24px; background: ${C.surface}; transform: scale(0.88) translateY(24px); z-index: -1; }
  .action-btns { display: flex; justify-content: center; align-items: center; gap: 16px; padding: 4px 0 12px; }
  .action-btn { border-radius: 50%; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 22px; transition: all .2s; box-shadow: 0 8px 24px rgba(0,0,0,.3); width: 56px; height: 56px; }
  .btn-skip { background: ${C.surface}; border: 2px solid ${C.red}; color: ${C.red}; }
  .btn-skip:hover { background: ${C.red}; color: #fff; transform: scale(1.08); }
  .btn-like { background: linear-gradient(135deg, ${C.pink}, ${C.violet}); color: #fff; width: 68px !important; height: 68px !important; font-size: 26px !important; }
  .btn-like:hover { transform: scale(1.1); box-shadow: 0 12px 32px rgba(236,72,153,.5); }
  .btn-star { background: ${C.surface}; border: 2px solid #F59E0B; color: #F59E0B; }
  .btn-star:hover { background: #F59E0B; color: #fff; transform: scale(1.08); }
  .hint-text { text-align: center; font-size: 12px; color: ${C.muted}; padding-bottom: 8px; }
  .match-overlay { position: fixed; inset: 0; z-index: 1000; background: rgba(15,13,31,.92); backdrop-filter: blur(12px); display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 24px; animation: fadeIn .4s ease; }
  @keyframes fadeIn { from{opacity:0;transform:scale(.95)} to{opacity:1;transform:scale(1)} }
  .match-glow { width: 200px; height: 200px; border-radius: 50%; position: absolute; background: radial-gradient(circle, rgba(236,72,153,.4) 0%, transparent 70%); animation: glow 2s infinite; pointer-events: none; }
  @keyframes glow { 0%,100%{transform:scale(1);opacity:.7} 50%{transform:scale(1.2);opacity:1} }
  .match-emoji { font-size: 48px; margin-bottom: 16px; animation: bounce .6s ease; }
  @keyframes bounce { 0%{transform:scale(0)} 60%{transform:scale(1.2)} 100%{transform:scale(1)} }
  .match-title { font-family: 'Syne', sans-serif; font-size: 42px; font-weight: 800; background: linear-gradient(135deg, ${C.pink}, ${C.violet}); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-bottom: 8px; }
  .match-sub { font-size: 15px; color: ${C.muted}; text-align: center; margin-bottom: 32px; line-height: 1.5; }
  .match-avatars { display: flex; align-items: center; gap: 16px; margin-bottom: 32px; }
  .match-avatar { width: 80px; height: 80px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 28px; font-weight: 800; border: 3px solid ${C.pink}; color: #fff; }
  .match-heart { font-size: 28px; }
  .match-btns { display: flex; flex-direction: column; gap: 12px; width: 100%; max-width: 280px; }
  .btn-primary { background: linear-gradient(135deg, ${C.pink}, ${C.violet}); color: #fff; border: none; border-radius: 16px; padding: 14px; font-size: 15px; font-weight: 600; cursor: pointer; transition: all .2s; font-family: 'DM Sans', sans-serif; width: 100%; }
  .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 12px 32px rgba(236,72,153,.4); }
  .btn-ghost { background: transparent; color: ${C.muted}; border: 1.5px solid ${C.border}; border-radius: 16px; padding: 12px; font-size: 14px; cursor: pointer; transition: all .2s; font-family: 'DM Sans', sans-serif; width: 100%; }
  .btn-ghost:hover { border-color: ${C.violet}; color: ${C.lavender}; }
  .empty-state { text-align: center; padding: 60px 20px; }
  .empty-emoji { font-size: 56px; margin-bottom: 16px; }
  .empty-title { font-family: 'Syne', sans-serif; font-size: 22px; font-weight: 700; margin-bottom: 8px; }
  .empty-sub { font-size: 14px; color: ${C.muted}; margin-bottom: 24px; }
  .section-label { font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; color: ${C.muted}; margin-bottom: 12px; }
  .my-idea-card { background: ${C.surface}; border: 1px solid ${C.border}; border-radius: 20px; padding: 18px; margin-bottom: 12px; }
  .my-idea-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 17px; margin-bottom: 6px; }
  .my-idea-desc { font-size: 13px; color: ${C.muted}; margin-bottom: 12px; }
  .my-idea-footer { display: flex; justify-content: space-between; align-items: center; }
  .my-stats { display: flex; gap: 16px; }
  .my-stat { font-size: 13px; color: #fff; }
  .my-stat strong { color: ${C.pink}; }
  .edit-btn { background: transparent; border: 1.5px solid ${C.border}; color: ${C.lavender}; border-radius: 10px; padding: 6px 14px; font-size: 12px; cursor: pointer; font-family: 'DM Sans', sans-serif; transition: all .2s; }
  .edit-btn:hover { border-color: ${C.violet}; background: ${C.card}; }
  .divider { height: 1px; background: ${C.border}; margin: 16px 0; }
  .form-card { background: ${C.surface}; border: 1px solid ${C.border}; border-radius: 20px; padding: 20px; margin-bottom: 16px; }
  .form-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 18px; margin-bottom: 16px; }
  .form-label { font-size: 12px; color: ${C.muted}; text-transform: uppercase; letter-spacing: .5px; margin-bottom: 6px; font-weight: 500; }
  .form-input, .form-textarea { width: 100%; background: ${C.card}; border: 1.5px solid ${C.border}; border-radius: 12px; padding: 12px 14px; font-size: 14px; color: #fff; outline: none; transition: border-color .2s; resize: none; font-family: 'DM Sans', sans-serif; }
  .form-input:focus, .form-textarea:focus { border-color: ${C.violet}; }
  .form-group { margin-bottom: 14px; }
  .tag-selector { display: flex; flex-wrap: wrap; gap: 8px; }
  .tag-opt { padding: 6px 14px; border-radius: 20px; font-size: 12px; font-weight: 500; cursor: pointer; border: 1.5px solid ${C.border}; color: ${C.muted}; transition: all .2s; }
  .tag-opt.selected { border-color: ${C.pink}; color: ${C.pink}; background: rgba(236,72,153,.1); }
  .submit-btn { width: 100%; background: linear-gradient(135deg, ${C.pink}, ${C.violet}); border: none; border-radius: 14px; padding: 14px; color: #fff; font-size: 15px; font-weight: 600; cursor: pointer; font-family: 'DM Sans', sans-serif; transition: all .2s; }
  .submit-btn:hover { transform: translateY(-2px); box-shadow: 0 12px 28px rgba(236,72,153,.4); }
  .chat-list { display: flex; flex-direction: column; gap: 2px; }
  .chat-item { display: flex; align-items: center; gap: 14px; padding: 14px 0; border-bottom: 1px solid ${C.border}; cursor: pointer; transition: opacity .2s; }
  .chat-item:hover { opacity: .8; }
  .chat-avatar { width: 48px; height: 48px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 18px; font-weight: 700; flex-shrink: 0; color: #fff; }
  .chat-info { flex: 1; min-width: 0; }
  .chat-name { font-weight: 600; font-size: 15px; margin-bottom: 2px; }
  .chat-preview { font-size: 13px; color: ${C.muted}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .chat-meta { display: flex; flex-direction: column; align-items: flex-end; gap: 4px; flex-shrink: 0; }
  .chat-time { font-size: 11px; color: ${C.muted}; }
  .chat-unread { background: ${C.pink}; color: #fff; font-size: 10px; font-weight: 700; border-radius: 10px; padding: 2px 7px; }
  .profile-header { background: ${C.surface}; border: 1px solid ${C.border}; border-radius: 20px; padding: 24px; margin-bottom: 12px; display: flex; flex-direction: column; align-items: center; text-align: center; }
  .big-avatar { width: 80px; height: 80px; border-radius: 50%; background: linear-gradient(135deg, ${C.pink}, ${C.violet}); display: flex; align-items: center; justify-content: center; font-size: 32px; font-weight: 800; margin-bottom: 12px; color: #fff; }
  .profile-name { font-family: 'Syne', sans-serif; font-size: 22px; font-weight: 800; margin-bottom: 4px; }
  .profile-role { color: ${C.lavender}; font-size: 14px; margin-bottom: 16px; }
  .skill-tags { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; }
  .skill-tag { padding: 5px 14px; border-radius: 20px; font-size: 12px; font-weight: 500; background: rgba(139,92,246,.2); border: 1px solid rgba(139,92,246,.4); color: ${C.lavender}; }
  .profile-stats { display: flex; gap: 32px; margin-top: 16px; }
  .p-stat { display: flex; flex-direction: column; align-items: center; }
  .p-stat-num { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 22px; color: ${C.pink}; }
  .p-stat-lbl { font-size: 11px; color: ${C.muted}; }
  .settings-card { background: ${C.surface}; border: 1px solid ${C.border}; border-radius: 20px; padding: 18px; margin-bottom: 12px; }
  .settings-item { display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid ${C.border}; cursor: pointer; font-size: 14px; }
  .settings-item:last-child { border-bottom: none; }
  .settings-arrow { color: ${C.muted}; }
  .pro-card { background: rgba(236,72,153,.08); border: 1px solid rgba(236,72,153,.3); border-radius: 16px; padding: 14px 18px; display: flex; justify-content: space-between; align-items: center; }
  .pro-btn { background: linear-gradient(135deg, ${C.pink}, ${C.violet}); border: none; border-radius: 10px; padding: 8px 16px; color: #fff; font-size: 12px; font-weight: 600; cursor: pointer; font-family: 'DM Sans', sans-serif; white-space: nowrap; }
  .bottom-nav { display: flex; padding: 12px 8px 20px; gap: 4px; position: sticky; bottom: 0; background: ${C.bg}; border-top: 1px solid ${C.border}; }
  .nav-btn { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 3px; cursor: pointer; padding: 8px 4px; border-radius: 12px; transition: all .2s; border: none; background: transparent; }
  .nav-btn:hover { background: ${C.surface}; }
  .nav-icon-inner { font-size: 20px; }
  .nav-lbl { font-size: 10px; color: ${C.muted}; font-weight: 500; }
  .nav-btn.active .nav-lbl { color: ${C.pink}; font-weight: 600; }
  .fade-in { animation: fadeIn .3s ease; }
`;

interface Idea {
  id: number;
  author: string;
  avatar: string;
  role: string;
  title: string;
  desc: string;
  tags: string[];
  need: string[];
  color: string;
  bg: string;
}

interface CardProps {
  idea: Idea;
  isTop: boolean;
  onSwipe: (dir: string) => void;
}

function IdeaCard({ idea, isTop, onSwipe }: CardProps) {
  const startRef = useRef<{ x: number; y: number } | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dir, setDir] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);

  const getPos = (e: React.MouseEvent | React.TouchEvent) => {
    if ("touches" in e) return { x: e.touches[0].clientX, y: e.touches[0].clientY };
    return { x: e.clientX, y: e.clientY };
  };

  const onStart = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isTop) return;
    startRef.current = getPos(e);
    setDragging(true);
  };
  const onMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!dragging || !startRef.current) return;
    const pos = getPos(e);
    const dx = pos.x - startRef.current.x;
    const dy = pos.y - startRef.current.y;
    setOffset({ x: dx, y: dy });
    setDir(dx > 40 ? "like" : dx < -40 ? "nope" : null);
  };
  const onEnd = () => {
    if (!dragging) return;
    setDragging(false);
    if (offset.x > 80) { onSwipe("like"); return; }
    if (offset.x < -80) { onSwipe("nope"); return; }
    setOffset({ x: 0, y: 0 });
    setDir(null);
  };

  const rotate = offset.x * 0.08;
  const style: React.CSSProperties = isTop ? {
    transform: `translate(${offset.x}px, ${offset.y}px) rotate(${rotate}deg)`,
    transition: dragging ? "none" : "transform .4s cubic-bezier(.175,.885,.32,1.275)",
    zIndex: 10,
  } : {};

  return (
    <div
      className={`idea-card${dir === "like" ? " showing-like" : ""}${dir === "nope" ? " showing-nope" : ""}`}
      style={style}
      onMouseDown={onStart} onMouseMove={onMove} onMouseUp={onEnd} onMouseLeave={onEnd}
      onTouchStart={onStart} onTouchMove={onMove} onTouchEnd={onEnd}
    >
      <div className="card-bg" style={{ background: idea.bg }} />
      <div className="card-gradient" />
      <div className="swipe-like">ИНТЕРЕСНО</div>
      <div className="swipe-nope">ПРОПУСТИТЬ</div>
      <div className="card-content">
        <div className="card-top">
          <div className="author-chip">
            <div className="avatar" style={{ background: idea.color }}>{idea.avatar}</div>
            <div>
              <div className="author-name">{idea.author}</div>
              <div className="author-role">{idea.role}</div>
            </div>
          </div>
          <div className="card-badge">{idea.tags[0]}</div>
        </div>
        <div>
          <h2 className="card-title">{idea.title}</h2>
          <p className="card-desc">{idea.desc}</p>
          <div className="card-tags">
            {idea.tags.slice(1).map((t) => <span key={t} className="tag">{t}</span>)}
          </div>
          <div className="card-need">
            <span className="need-label">Ищем:</span>
            <div className="need-roles">
              {idea.need.map((r) => <span key={r} className="need-role">{r}</span>)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("swipe");
  const [swipeTab, setSwipeTab] = useState("Идеи");
  const [cards, setCards] = useState<Idea[]>(IDEAS);
  const [match, setMatch] = useState<Idea | null>(null);
  const [liked, setLiked] = useState<Idea[]>([]);
  const [formData, setFormData] = useState({ title: "", desc: "", tags: [] as string[], role: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSwipe = (dir: string) => {
    const top = cards[cards.length - 1];
    if (!top) return;
    if (dir === "like" && Math.random() > 0.5) {
      setMatch(top);
    } else {
      if (dir === "like") setLiked((l) => [...l, top]);
      setCards((c) => c.slice(0, -1));
    }
  };

  const closeMatch = () => {
    if (match) setLiked((l) => [...l, match]);
    setCards((c) => c.slice(0, -1));
    setMatch(null);
  };

  const toggleTag = (t: string) => {
    setFormData((f) => ({
      ...f,
      tags: f.tags.includes(t) ? f.tags.filter((x) => x !== t) : [...f.tags, t],
    }));
  };

  const handleSubmit = () => {
    if (!formData.title.trim()) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ title: "", desc: "", tags: [], role: "" });
      setTab("ideas");
    }, 2000);
  };

  const allTags = ["Стартап", "Медиа", "Арт", "Музыка", "EdTech", "Mobile", "Social", "B2C", "B2B"];

  const CHATS = [
    { name: "Подкаст Gen Z", avatar: "И", color: C.pink, preview: "Круто! Когда созвон?", time: "13:45", unread: 2 },
    { name: "Mobile App", avatar: "М", color: C.violet, preview: "Скину Figma-ссылку", time: "12:20", unread: 0 },
    { name: "Telegram-журнал", avatar: "А", color: "#A78BFA", preview: "Жду твоё портфолио", time: "Вчера", unread: 1 },
    { name: "indie-pop EP", avatar: "С", color: "#F472B6", preview: "Слушай, идея!", time: "Вчера", unread: 0 },
  ];

  return (
    <>
      <style>{css}</style>
      <div className="app">
        <div className="navbar">
          <div className="logo">Creative<span> Tinder</span><span className="logo-dot" /></div>
          <div className="nav-icons">
            <div className="nav-icon notif-dot" onClick={() => setTab("matches")}>🤝</div>
            <div className="nav-icon" onClick={() => setTab("profile")}>👤</div>
          </div>
        </div>

        {tab === "swipe" && (
          <div className="page fade-in">
            <div className="tabs">
              {["Идеи", "Команды", "Популярное"].map((t) => (
                <div key={t} className={`tab${swipeTab === t ? " active" : ""}`} onClick={() => setSwipeTab(t)}>{t}</div>
              ))}
            </div>
            <div className="stats-bar">
              <div className="stat-chip"><span className="stat-num">{liked.length}</span><span className="stat-lbl">Понравилось</span></div>
              <div className="stat-chip"><span className="stat-num">{IDEAS.length - cards.length}</span><span className="stat-lbl">Просмотрено</span></div>
              <div className="stat-chip"><span className="stat-num">7</span><span className="stat-lbl">Матчей</span></div>
            </div>
            {cards.length > 0 ? (
              <>
                <div className="card-stack">
                  <div className="card-back2" />
                  <div className="card-back" />
                  {cards.map((idea, i) => (
                    <IdeaCard key={idea.id} idea={idea} isTop={i === cards.length - 1} onSwipe={handleSwipe} />
                  ))}
                </div>
                <div className="action-btns">
                  <button className="action-btn btn-skip" onClick={() => handleSwipe("nope")}>✕</button>
                  <button className="action-btn btn-like" onClick={() => handleSwipe("like")}>♥</button>
                  <button className="action-btn btn-star" onClick={() => handleSwipe("like")}>★</button>
                </div>
                <p className="hint-text">Свайп вправо — интересно · влево — пропустить</p>
              </>
            ) : (
              <div className="empty-state">
                <div className="empty-emoji">🎉</div>
                <div className="empty-title">Вы просмотрели все идеи!</div>
                <div className="empty-sub">Вернитесь позже — появятся новые проекты</div>
                <button className="btn-primary" style={{ maxWidth: 240, margin: "0 auto", display: "block" }} onClick={() => setCards(IDEAS)}>
                  Обновить ленту
                </button>
              </div>
            )}
          </div>
        )}

        {tab === "ideas" && (
          <div className="page fade-in">
            <div className="section-label">Мои идеи</div>
            {MY_IDEAS.map((idea) => (
              <div className="my-idea-card" key={idea.id}>
                <div className="my-idea-title">{idea.title}</div>
                <div className="my-idea-desc">{idea.desc}</div>
                <div className="card-tags" style={{ marginBottom: 12 }}>
                  {idea.tags.map((t) => <span key={t} className="tag" style={{ background: "rgba(139,92,246,.2)", color: C.lavender }}>{t}</span>)}
                </div>
                <div className="my-idea-footer">
                  <div className="my-stats">
                    <div className="my-stat">👁 <strong>{idea.views}</strong> просмотров</div>
                    <div className="my-stat">🤝 <strong>{idea.matches}</strong> матчей</div>
                  </div>
                  <button className="edit-btn">Изменить</button>
                </div>
              </div>
            ))}
            <div className="divider" />
            <div className="section-label">Новая идея</div>
            <div className="form-card">
              <div className="form-group">
                <div className="form-label">Название проекта</div>
                <input className="form-input" placeholder="Название вашей идеи..." value={formData.title} onChange={(e) => setFormData((f) => ({ ...f, title: e.target.value }))} />
              </div>
              <div className="form-group">
                <div className="form-label">Описание</div>
                <textarea className="form-textarea" rows={3} placeholder="Расскажите о проекте..." value={formData.desc} onChange={(e) => setFormData((f) => ({ ...f, desc: e.target.value }))} />
              </div>
              <div className="form-group">
                <div className="form-label">Теги</div>
                <div className="tag-selector">
                  {allTags.map((t) => (
                    <div key={t} className={`tag-opt${formData.tags.includes(t) ? " selected" : ""}`} onClick={() => toggleTag(t)}>{t}</div>
                  ))}
                </div>
              </div>
              <div className="form-group">
                <div className="form-label">Кого ищете?</div>
                <input className="form-input" placeholder="Например: Frontend Dev, Дизайнер..." value={formData.role} onChange={(e) => setFormData((f) => ({ ...f, role: e.target.value }))} />
              </div>
              <button className="submit-btn" onClick={handleSubmit}>
                {submitted ? "Идея опубликована!" : "Опубликовать идею →"}
              </button>
            </div>
          </div>
        )}

        {tab === "matches" && (
          <div className="page fade-in">
            <div className="section-label">Матчи</div>
            <div className="stats-bar">
              <div className="stat-chip"><span className="stat-num">7</span><span className="stat-lbl">Матчей</span></div>
              <div className="stat-chip"><span className="stat-num">3</span><span className="stat-lbl">Активных</span></div>
              <div className="stat-chip"><span className="stat-num">80%</span><span className="stat-lbl">Отклик</span></div>
            </div>
            <div className="chat-list">
              {CHATS.map((ch, i) => (
                <div className="chat-item" key={i}>
                  <div className="chat-avatar" style={{ background: ch.color + "33", border: `2px solid ${ch.color}` }}>{ch.avatar}</div>
                  <div className="chat-info">
                    <div className="chat-name">{ch.name}</div>
                    <div className="chat-preview">{ch.preview}</div>
                  </div>
                  <div className="chat-meta">
                    <span className="chat-time">{ch.time}</span>
                    {ch.unread > 0 && <span className="chat-unread">{ch.unread}</span>}
                  </div>
                </div>
              ))}
            </div>
            {liked.length > 0 && (
              <>
                <div className="divider" />
                <div className="section-label">Понравившиеся идеи</div>
                {liked.map((idea) => (
                  <div key={idea.id} style={{ background: C.surface, borderRadius: 16, padding: 16, marginBottom: 10, border: `1px solid ${C.border}` }}>
                    <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, marginBottom: 4 }}>{idea.title}</div>
                    <div style={{ fontSize: 12, color: C.muted }}>{idea.author} · {idea.role}</div>
                  </div>
                ))}
              </>
            )}
          </div>
        )}

        {tab === "profile" && (
          <div className="page fade-in">
            <div className="profile-header">
              <div className="big-avatar">А</div>
              <div className="profile-name">Александра П.</div>
              <div className="profile-role">Маркетолог · Москва</div>
              <div className="skill-tags">
                {["SMM", "Стратегия", "Контент", "B2C", "Growth"].map((s) => <span key={s} className="skill-tag">{s}</span>)}
              </div>
              <div className="profile-stats">
                <div className="p-stat"><span className="p-stat-num">3</span><span className="p-stat-lbl">Идеи</span></div>
                <div className="p-stat"><span className="p-stat-num">7</span><span className="p-stat-lbl">Матчи</span></div>
                <div className="p-stat"><span className="p-stat-num">112</span><span className="p-stat-lbl">Просмотры</span></div>
              </div>
            </div>
            <div className="settings-card">
              {["Редактировать профиль", "Уведомления", "Приватность", "О продукте"].map((item, i) => (
                <div className="settings-item" key={i}>
                  <span>{item}</span>
                  <span className="settings-arrow">›</span>
                </div>
              ))}
            </div>
            <div className="pro-card">
              <div>
                <div style={{ fontWeight: 600, marginBottom: 2 }}>Creative Tinder Pro</div>
                <div style={{ fontSize: 12, color: C.muted }}>Расширенный поиск · Продвижение идей</div>
              </div>
              <button className="pro-btn">Pro →</button>
            </div>
          </div>
        )}

        <div className="bottom-nav">
          {[
            { id: "swipe", icon: "🔥", label: "Идеи" },
            { id: "ideas", icon: "💡", label: "Мои идеи" },
            { id: "matches", icon: "🤝", label: "Матчи" },
            { id: "profile", icon: "👤", label: "Профиль" },
          ].map((n) => (
            <button key={n.id} className={`nav-btn${tab === n.id ? " active" : ""}`} onClick={() => setTab(n.id)}>
              <span className="nav-icon-inner">{n.icon}</span>
              <span className="nav-lbl">{n.label}</span>
            </button>
          ))}
        </div>

        {match && (
          <div className="match-overlay">
            <div className="match-glow" />
            <div className="match-emoji">🎉</div>
            <div className="match-title">MATCH!</div>
            <p className="match-sub">Вам и автору понравились<br />идеи друг друга!</p>
            <div className="match-avatars">
              <div className="match-avatar" style={{ background: "linear-gradient(135deg, #EC4899, #8B5CF6)" }}>А</div>
              <div className="match-heart">❤️</div>
              <div className="match-avatar" style={{ background: match.bg }}>{match.avatar}</div>
            </div>
            <div className="match-btns">
              <button className="btn-primary" onClick={closeMatch}>Написать в Telegram</button>
              <button className="btn-ghost" onClick={closeMatch}>Продолжить свайпать</button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
