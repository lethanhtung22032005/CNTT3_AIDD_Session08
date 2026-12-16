import {useEffect, useState} from 'react';

const SEARCH_DEFAULT = {date: '2026-12-14', startTime: '09:00', endTime: '10:00', people: '4'};

function SearchBlock({onResults}) {
  const [form, setForm] = useState(SEARCH_DEFAULT);
  const [error, setError] = useState('');
  const field = (name) => ({value: form[name], onChange: (event) => setForm({...form, [name]: event.target.value})});

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    const query = new URLSearchParams(form).toString();
    const response = await fetch(`/api/rooms/available?${query}`);
    const result = await response.json();
    if (!response.ok) {
      setError(result.error);
      onResults(null);
      return;
    }
    onResults(result, form);
  };

  return (
    <section className="search-block" aria-label="Tìm phòng trống">
      <form className="search-form" onSubmit={submit}>
        <label>Ngày <input type="date" {...field('date')} /></label>
        <label>Từ <input type="time" {...field('startTime')} /></label>
        <label>Đến <input type="time" {...field('endTime')} /></label>
        <label>Số người <input type="number" {...field('people')} /></label>
        <button type="submit" className="btn-primary">Tìm phòng trống</button>
      </form>
      {error && <p className="error-text search-error">{error}</p>}
    </section>
  );
}

export default function Rooms({onBookRoom}) {
  const [searchResult, setSearchResult] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    fetch('/api/rooms')
      .then((response) => {
        if (!response.ok) throw new Error('Không tải được danh sách phòng');
        return response.json();
      })
      .then((data) => {
        if (active) {
          setRooms(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <p className="status-text">Đang tải danh sách phòng...</p>;
  }

  if (error) {
    return <p className="error-text">{error}</p>;
  }

  if (rooms.length === 0) {
    return (
      <div className="empty-state">
        <p>Chưa có phòng họp nào.</p>
      </div>
    );
  }

  return (
    <>
    <SearchBlock onResults={(result, query) => setSearchResult(result ? {rooms: result, query} : null)} />
    {searchResult && (
      <section className="search-results" aria-label="Kết quả tìm phòng">
        {searchResult.rooms.length === 0 ? (
          <p className="empty-state">Không còn phòng phù hợp</p>
        ) : (
          <div className="room-grid">
            {searchResult.rooms.map((room) => (
              <article key={room.id} className="room-card result-card">
                <div className="room-card-info">
                  <h2 className="room-name">{room.name}</h2>
                  <p className="room-capacity">Sức chứa: {room.capacity} người</p>
                </div>
                <button
                  type="button"
                  className="btn-primary room-book-btn"
                  onClick={() => onBookRoom(room.id, searchResult.query)}
                >
                  Đặt phòng này
                </button>
              </article>
            ))}
          </div>
        )}
      </section>
    )}
    <section aria-label="Danh sách phòng họp">
      <p className="rooms-subtitle">Chọn phòng họp phù hợp và đặt lịch nhanh chóng</p>
      <div className="room-grid">
        {rooms.map((room) => (
          <article key={room.id} className="room-card">
            <div className="room-card-info">
              <h2 className="room-name">{room.name}</h2>
              <p className="room-capacity">Sức chứa: {room.capacity} người</p>
            </div>
            <button
              type="button"
              className="btn-primary room-book-btn"
              onClick={() => onBookRoom(room.id)}
            >
              Đặt phòng này
            </button>
          </article>
        ))}
      </div>
    </section>
    </>
  );
}
