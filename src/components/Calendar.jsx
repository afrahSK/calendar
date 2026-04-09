import React, { useState } from 'react'
import './calendar.css'
import bg from '../assets/bg.jpg'

const Calendar = () => {
    const bind_cnt = 29;
    const today = new Date();

    const [currentYear, setCurrentYear] = useState(today.getFullYear());
    const [currentMonth, setCurrentMonth] = useState(today.getMonth());
    const [selectedDate, setSelectedDate] = useState(null);
    const [notes, setNotes] = useState({});
    const [monthNote, setMonthNote] = useState("");
    const [activeTab, setActiveTab] = useState("month");

    const monthNames = ['January','February','March','April','May','June',
                        'July','August','September','October','November','December'];
    const days = ['MON','TUE','WED','THU','FRI','SAT','SUN'];

    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const firstDayRaw = new Date(currentYear, currentMonth, 1).getDay();
    const firstDayMonBased = (firstDayRaw + 6) % 7;

    const prevMonthDays = new Date(currentYear, currentMonth, 0).getDate();
    const leadOverflow = Array.from({ length: firstDayMonBased },
        (_, i) => prevMonthDays - firstDayMonBased + 1 + i);

    const totalCells = leadOverflow.length + daysInMonth;
    const trailCount = totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7);
    const trailOverflow = Array.from({ length: trailCount }, (_, i) => i + 1);

    const noteKey = (day) => `${currentYear}-${currentMonth}-${day}`;

    const goBack = () => {
        if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(y => y - 1); }
        else setCurrentMonth(m => m - 1);
        setSelectedDate(null);
    };

    const goForward = () => {
        if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(y => y + 1); }
        else setCurrentMonth(m => m + 1);
        setSelectedDate(null);
    };

    const isToday = (day) =>
        day === today.getDate() &&
        currentMonth === today.getMonth() &&
        currentYear === today.getFullYear();

    return (
        <>
            <div className="calendar">
                <div className="binds">
                    {Array.from({ length: bind_cnt }).map((_, i) => (
                        <div className="wire_set" key={i}>
                            <div className="wires">
                                <div className="set"></div>
                                <div className="set"></div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="box_set">
                    {Array.from({ length: bind_cnt }).map((_, i) => (
                        <div className="box" key={i}></div>
                    ))}
                </div>
                <div className="mockup">
                    <div className="image-div">
                        <img src={bg} alt="nature img" className='cal-img' />
                    </div>
                    <div className="mid-content">
                        <div className="month-div">
                            <p>{currentYear}</p>
                            <span>{monthNames[currentMonth]}</span>
                        </div>
                    </div>
                    <div className="cal-main">
                        <div className="cal-notes">
                            <div className="tabs">
                                <button
                                    className={activeTab === 'month' ? 'tab-active' : ''}
                                    onClick={() => setActiveTab("month")}
                                >Month Notes</button>
                                <button
                                    className={activeTab === 'daily' ? 'tab-active' : ''}
                                    onClick={() => setActiveTab("daily")}
                                >Daily Notes</button>
                            </div>
                            {activeTab === "month" ? (
                                <textarea
                                    placeholder="Write month notes..."
                                    value={monthNote}
                                    onChange={(e) => setMonthNote(e.target.value)}
                                />
                            ) : (
                                selectedDate ? (
                                    <textarea
                                        placeholder={`Note for ${selectedDate}`}
                                        value={notes[noteKey(selectedDate)] || ""}
                                        onChange={(e) =>
                                            setNotes({ ...notes, [noteKey(selectedDate)]: e.target.value })
                                        }
                                    />
                                ) : (
                                    <p className='date-msg'>Click a date to add a note.</p>
                                )
                            )}
                        </div>

                        <div className="cal-dates">
                            <div className="cal-nav">
                                <button className="nav-btn" onClick={goBack}>&#8249;</button>
                                <span className="nav-label">
                                    {monthNames[currentMonth].slice(0,3).toUpperCase()} {currentYear}
                                </span>
                                <button className="nav-btn" onClick={goForward}>&#8250;</button>
                            </div>

                            <div className="day-labels">
                                {days.map((d, i) => (
                                    <div className={`day-label${i >= 5 ? ' weekend' : ''}`} key={d}>{d}</div>
                                ))}
                            </div>

                            <div className="dates-grid">
                                {leadOverflow.map(d => (
                                    <div className="date-cell overflow" key={`l${d}`}>{d}</div>
                                ))}
                                {Array.from({ length: daysInMonth }, (_, i) => {
                                    const day = i + 1;
                                    const col = (leadOverflow.length + i) % 7;
                                    const weekend = col === 5 || col === 6;
                                    const hasNote = !!notes[noteKey(day)];
                                    return (
                                        <div
                                            key={day}
                                            className={[
                                                'date-cell',
                                                weekend ? 'weekend' : '',
                                                isToday(day) ? 'today' : '',
                                                hasNote ? 'has-note' : '',
                                                selectedDate === day ? 'selected' : ''
                                            ].filter(Boolean).join(' ')}
                                            onClick={() => { setSelectedDate(day); setActiveTab("daily"); }}
                                        >
                                            {day}
                                        </div>
                                    );
                                })}
                                {trailOverflow.map(d => (
                                    <div className="date-cell overflow" key={`t${d}`}>{d}</div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Calendar