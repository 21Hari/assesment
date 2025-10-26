import React, {useEffect, useState} from "react";


export default function HistoryTab(){
  const [list, setList] = useState([]);
  const [detail, setDetail] = useState(null);

  useEffect(()=>{ load(); }, []);
  async function load(){
    const res = await fetch.get("/api/quizzes");
    setList(res.data);
  }
  async function open(id){
    const r = await fetch.get(`/api/quizzes/${id}`);
    setDetail(r.data);
  }
  function close(){ setDetail(null); }

  return (
    <div>
      <div className="card">
        <table>
          <thead><tr><th>ID</th><th>Title</th><th>URL</th><th>When</th><th></th></tr></thead>
          <tbody>
            {list.map(i => (
              <tr key={i.id}>
                <td>{i.id}</td><td>{i.title}</td><td className="url">{i.url}</td>
                <td>{new Date(i.created_at).toLocaleString()}</td>
                <td><button onClick={()=>open(i.id)}>Details</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {detail && (
        <div className="modal">
          <div className="modal-body">
            <button className="close" onClick={close}>×</button>
            <h2>{detail.title}</h2>
            <p>{detail.summary}</p>
            {detail.quiz.map((q, idx)=>(
              <div key={idx} className="question">
                <strong>{idx+1}. {q.question}</strong>
                <ul>{q.options.map(o => <li key={o}>{o}</li>)}</ul>
                <p><em>{q.answer}</em> — {q.explanation}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
