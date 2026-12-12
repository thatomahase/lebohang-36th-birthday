import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Camera, Heart, ImagePlus, Music2, Pause, Play, Volume2, X, Star } from 'lucide-react';

const openingPhotos = [
  { id:'stadium', src:'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1600&q=85', caption:'A night made for the beautiful game' },
  { id:'lights', src:'https://images.unsplash.com/photo-1508098682722-e99c643e7f0b?auto=format&fit=crop&w=1200&q=85', caption:'Blue runs through the heart' },
  { id:'style', src:'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1200&q=85', caption:'Always carrying himself with style' }
];

function App() {
  const [photos, setPhotos] = useState(() => {
    try { return JSON.parse(localStorage.getItem('lgm36-photos')) || openingPhotos; } catch { return openingPhotos; }
  });
  const [favourites, setFavourites] = useState(() => {
    try { return JSON.parse(localStorage.getItem('lgm36-favs')) || []; } catch { return []; }
  });
  const [selected, setSelected] = useState(null);
  const [track, setTrack] = useState(null);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);
  const fileRef = useRef(null);
  const musicRef = useRef(null);

  useEffect(() => { localStorage.setItem('lgm36-photos', JSON.stringify(photos)); }, [photos]);
  useEffect(() => { localStorage.setItem('lgm36-favs', JSON.stringify(favourites)); }, [favourites]);
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) audio.play().catch(() => setPlaying(false));
    else audio.pause();
  }, [playing, track]);

  const addPhotos = (event) => {
    const files = Array.from(event.target.files || []);
    files.filter(f => f.type.startsWith('image/')).forEach(file => {
      const reader = new FileReader();
      reader.onload = () => setPhotos(prev => [...prev, { id: crypto.randomUUID(), src: reader.result, caption: file.name.replace(/\.[^.]+$/, '') }]);
      reader.readAsDataURL(file);
    });
    event.target.value = '';
  };
  const chooseMusic = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (track?.url) URL.revokeObjectURL(track.url);
    setTrack({ name: file.name, url: URL.createObjectURL(file) });
    setPlaying(true);
  };
  const toggleFavourite = (id) => setFavourites(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  return (
    <main>
      <section className="hero" id="top">
        <div className="hero-image" />
        <div className="hero-shade" />
        <nav className="nav"><a className="brand" href="#top"><span className="brand-mark">L</span><span>THE EXCELLENCE EDITION</span></a><a className="nav-link" href="#tribute">THE TRIBUTE <ArrowUpRight size={15}/></a></nav>
        <div className="hero-content">
          <p className="eyebrow"><span /> A CELEBRATION OF GREATNESS <span /></p>
          <p className="hero-kicker">HAPPY 36TH BIRTHDAY</p>
          <h1>Lebohang<br/><em>Gift Mahase.</em></h1>
          <p className="hero-copy">Thirty-six years of presence, passion, character and becoming.</p>
          <a className="discover" href="#tribute">DISCOVER THE TRIBUTE <ArrowDown size={16}/></a>
        </div>
        <div className="hero-bottom"><span>13 DECEMBER · A LIFE WORTH CELEBRATING</span><span>01 / 36</span></div>
      </section>

      <section className="intro section-pad" id="tribute">
        <div className="section-index">01 — THE MAN</div>
        <div className="intro-grid">
          <div><p className="eyebrow gold">MORE THAN A NUMBER</p><h2>Some people don't<br/>just enter a room.<br/><em>They change it.</em></h2></div>
          <div className="intro-text"><p className="lead">Today is about celebrating the person behind the milestones.</p><p>Lebohang, you are a rare combination of strength and heart. A man with style, a love for the things that move him, and a personality that leaves its mark. You feel deeply, stand by what is true, and bring your own unmistakable energy into every space.</p><p>Thirty-six is not simply another year. It is another chapter in a story still being written — with purpose, courage, laughter and excellence.</p><div className="signature">Here's to you. <span>— With love</span></div></div>
        </div>
      </section>

      <section className="blue-hour">
        <div className="stadium-glow" />
        <div className="blue-inner"><p className="eyebrow">UNDER THE LIGHTS</p><h2>Blue in the heart.<br/><em>Gold in the spirit.</em></h2><p className="blue-copy">For the nights that become memories, the songs that become anthems, and the team that never leaves your heart. Here's to the passion that makes life yours.</p><div className="chelsea-seal"><span>36</span><small>YEARS<br/>OF GREATNESS</small></div></div>
        <div className="blue-caption">THE GAME. THE MUSIC. THE MOMENTS.</div>
      </section>

      <section className="qualities section-pad">
        <div className="section-index">02 — THE DETAILS</div><p className="eyebrow gold">WHAT MAKES YOU, YOU</p><h2>A character all<br/><em>your own.</em></h2>
        <div className="quality-grid">
          <article><span>01</span><h3>True to yourself</h3><p>Grounded in what matters. Genuine in a world that can sometimes forget how to be.</p></article>
          <article><span>02</span><h3>Heart &amp; soul</h3><p>There is strength in feeling deeply, and something powerful about a man who cares.</p></article>
          <article><span>03</span><h3>Effortless style</h3><p>The details matter. The presence is natural. The signature is unmistakably yours.</p></article>
          <article><span>04</span><h3>Made of passion</h3><p>Good music, beautiful football, great moments — you know how to appreciate the things you love.</p></article>
        </div>
      </section>

      <section className="gallery-section section-pad" id="memories">
        <div className="section-index">03 — THE GALLERY</div><div className="gallery-heading"><div><p className="eyebrow gold">MOMENTS &amp; MEMORIES</p><h2>The story, <em>in frames.</em></h2></div><button className="outline-button" onClick={() => fileRef.current?.click()}><ImagePlus size={16}/> ADD PHOTOS</button><input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={addPhotos}/></div>
        <p className="gallery-note">Add your favourite photographs and make this gallery your own.</p>
        <div className="photo-grid">{photos.map((photo, i) => <article className={'photo-card photo-' + (i % 3)} key={photo.id}><button className="photo-open" onClick={() => setSelected(photo)}><img src={photo.src} alt={photo.caption}/><span className="photo-caption">{photo.caption}</span></button><button className={'favourite ' + (favourites.includes(photo.id) ? 'active' : '')} aria-label="Toggle favourite" onClick={() => toggleFavourite(photo.id)}><Heart size={17} fill={favourites.includes(photo.id) ? 'currentColor' : 'none'}/></button></article>)}</div>
        <div className="gallery-foot"><span><Camera size={15}/> {photos.length} MOMENTS</span><span><Heart size={15}/> {favourites.length} FAVOURITES</span></div>
      </section>

      <section className="soundtrack">
        <div className="sound-art"><div className="sound-ring"><Music2 size={34}/></div><span>THE SOUNDTRACK</span></div>
        <div className="sound-copy"><p className="eyebrow gold">SET THE MOOD</p><h2>Every great life<br/>has a <em>soundtrack.</em></h2><p>Bring the celebration to life. Choose a song from your device and let it play while you explore the tribute.</p><div className="player"><button className="play-button" onClick={() => track && setPlaying(!playing)} disabled={!track}>{playing ? <Pause size={18} fill="currentColor"/> : <Play size={18} fill="currentColor"/>}</button><div className="track-info"><strong>{track ? track.name : 'Your birthday soundtrack'}</strong><small>{track ? (playing ? 'NOW PLAYING' : 'READY TO PLAY') : 'ADD A SONG TO BEGIN'}</small></div><button className="outline-button small" onClick={() => musicRef.current?.click()}><Music2 size={15}/> CHOOSE MUSIC</button><input ref={musicRef} type="file" accept="audio/*" hidden onChange={chooseMusic}/></div>{track && <audio ref={audioRef} src={track.url} onEnded={() => setPlaying(false)} />}</div>
      </section>

      <footer className="footer section-pad"><p className="eyebrow gold">THE FINAL WORD</p><h2>Keep becoming.<br/><em>Keep being you.</em></h2><p className="footer-message">May this next chapter bring you peace that stays, joy that surprises you, opportunities that excite you, and memories worth keeping. May you never lose the things that make you who you are.</p><div className="footer-rule"/><div className="footer-bottom"><span>HAPPY 36TH, LEBOHANG.</span><span>MADE WITH LOVE · 2026</span></div></footer>

      {selected && <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setSelected(null)}><button className="lightbox-close" onClick={() => setSelected(null)}><X/></button><img src={selected.src} alt={selected.caption}/><p>{selected.caption}</p></div>}
    </main>
  );
}

export default App;