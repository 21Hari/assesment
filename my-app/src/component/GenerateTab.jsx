import React, {useState} from "react";


export default function GenerateTab(){
  const [url, setUrl]=useState("");
  const [loading, setLoading]=useState(false);
  const [result, setResult]=useState(null);
  const [takeMode, setTakeMode] = useState(false)
  const [answers, setAnswers] = useState({});

  async function onGenerate(){
    setLoading(true);
    try{
      const res = await fetch.post("/api/generate", {url});
      setResult(res.data);
    }catch(e){
      alert(e.response?.data?.detail || e.message);
    } finally { setLoading(false); }
  }

  function selectAnswer(qIndex, option){
    setAnswers({...answers, [qIndex]: option});
  }
  function grade(){
    if(!result) return;
    let correct=0;
    result.quiz.forEach((q,i)=>{ if(q.answer===answers[i]) correct++; });
    alert(`${correct} / ${result.quiz.length}`);
  }

  return (
    <div>
      <div className="card">
        <input placeholder="https://en.wikipedia.org/wiki/Alan_Turing" value={url} onChange={e=>setUrl(e.target.value)} />
        <div className="row">
          <button onClick={onGenerate} disabled={loading}>{loading? "Generating..." : "Generate Quiz"}</button>
          <label><input type="checkbox" checked={takeMode} onChange={e=>setTakeMode(e.target.checked)} /> Take Quiz mode</label>
        </div>
      </div>

      {result && (
        <div className="card">
          <h2>{result.title}</h2>
          <p>{result.summary}</p>
          <h3>Quiz</h3>
          {result.quiz.map((q, idx)=>(
            <div key={idx} className="question">
              <strong>{idx+1}. {q.question} <small>({q.difficulty})</small></strong>
              <ul>
                {q.options.map(opt=>(
                  <li key={opt}>
                    {takeMode ? (
                      <label><input type="radio" name={`q${idx}`} onChange={()=>selectAnswer(idx,opt)} /> {opt}</label>
                    ) : <span>{opt}</span>}
                  </li>
                ))}
              </ul>
              {!takeMode && <p><em>Answer: {q.answer}</em> — {q.explanation}</p>}
            </div>
          ))}
          {takeMode && <div><button onClick={grade}>Submit</button></div>}
          <h4>Related topics</h4>
          <div className="chips">{result.related_topics?.map(t => <span key={t} className="chip">{t}</span>)}</div>
        </div>
      )}
    </div>
  );
}
