import React from "react";

function HiredTrainers() {
  const trainers = [
    {
      name: "Rahul Sharma",
      skill: "Java DSA",
      project: "College Training",
      start: "24 Aug 2026",
      status: "WORKING",
    },
  ];

  return (
    <div className="page">
      <h1>Hired Trainers</h1>
      <p>Trainers currently hired by you.</p>

      <div className="grid">
        {trainers.map((trainer, index) => (
          <div className="card" key={index}>
            <div className="avatar">
              {trainer.name.charAt(0)}
            </div>

            <h3>{trainer.name}</h3>

            <p>
              <strong>Skill:</strong> {trainer.skill}
            </p>

            <p>
              <strong>Project:</strong> {trainer.project}
            </p>

            <p>
              <strong>Start:</strong> {trainer.start}
            </p>

            <span className="working">
              {trainer.status}
            </span>
          </div>
        ))}
      </div>

      <style>{`
        .page {
          padding:30px;
          background:#f8fafc;
          min-height:100vh;
        }

        .page > p {
          color:#64748b;
        }

        .grid {
          display:grid;
          grid-template-columns:repeat(3,1fr);
          gap:20px;
          margin-top:25px;
        }

        .card {
          background:white;
          padding:25px;
          border-radius:12px;
          box-shadow:0 4px 15px rgba(0,0,0,.06);
        }

        .avatar {
          width:50px;
          height:50px;
          background:#2563eb;
          color:white;
          border-radius:50%;
          display:flex;
          justify-content:center;
          align-items:center;
          font-weight:bold;
        }

        .card p {
          color:#64748b;
          font-size:14px;
        }

        .working {
          display:inline-block;
          margin-top:10px;
          background:#dcfce7;
          color:#166534;
          padding:6px 12px;
          border-radius:20px;
          font-size:11px;
          font-weight:bold;
        }

        @media(max-width:900px) {
          .grid {
            grid-template-columns:1fr 1fr;
          }
        }

        @media(max-width:600px) {
          .grid {
            grid-template-columns:1fr;
          }
        }
      `}</style>
    </div>
  );
}

export default HiredTrainers;