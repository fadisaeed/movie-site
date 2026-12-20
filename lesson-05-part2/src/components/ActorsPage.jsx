import ActorList from "./ActorList.jsx";
import ActorsToolbar from "./ActorsToolbar.jsx";
import { actors } from "../data/actors.js";
import ActorCard from "./ActorCard.jsx";
import { act, useState } from "react";


function ActorsPage() {
  let arr=[...actors];
    const [country,ChangedCountry]=useState("all")
    const [actorname,actornamechange]=useState("");
    const [sortChoosed,sortChange]=useState("name");
  const [oscar,oscarChange]=useState(false);
  const popularActors=actors.filter(actor=>actor.popularity>=90);
  let filtred=filterdActors();
  function oscarChangeClick()
  {
    oscarChange(!oscar);
  }
  function filterdActors()
  {
    if(actorname)
      arr=arr.filter(actor=>actor.name.toLowerCase().trim().includes(actorname.toLowerCase().trim()));
    if(oscar)
      arr=arr.filter(actor=>actor.oscars>=1);
    if(country!=="all")
    {
      arr=arr.filter(actor=>actor.country===country);
    }
    if(sortChoosed==="name")
      arr=arr.sort((a,b)=>a.name.localeCompare(b.name));
    else
      if(sortChoosed==="age")
        arr=arr.sort((a,b)=>b.birthYear-a.birthYear);
    else
      if(sortChoosed==="popularity")
        arr=arr.sort((a,b)=>b.popularity-a.popularity);
      else
      if(sortChoosed==="movies")
        arr=arr.sort((a,b)=>b.movieIds.length-a.movieIds.length);

    return arr;
  }
  function resetAllFilters()
  {
    oscarChange(false);
    actornamechange("");
    ChangedCountry("all");
  }
  return (
    <>
      <section className="page__intro">
        <h1>השחקנים</h1>
        <p>מי משחק בסרטים שבקטלוג שלנו.</p>
      </section>

        <div>
          <p>שחקנים פופולריים</p>
           <ActorList actors={popularActors}/>
        </div>
      <div className="toolbar">
        <ActorsToolbar actorname={actorname} actornamechange={actornamechange} oscar={oscar} oscarChange={oscarChange} country={country} countryChange={ChangedCountry} sortChoosed={sortChoosed} sortChange={sortChange}/>
        <button className={oscar?"btn btn--active": "btn"} onClick={oscarChangeClick}>רק זוכי אוסקר</button>
        {(actorname!==""||oscar!==false||country!=="all")?<button onClick={resetAllFilters}>reset</button>:""}
      </div>
        <p className={filtred.length==0?"actor-list__empty":""}>{filtred.length>0?("כל השחקנים")+"("+filtred.length+")":("כל השחקנים")+"("+filtred.length+")"+"לא נמצאו שחקנים. נסו לשנות את החיפוש או את הסינון"}</p>
      <ActorList title="כל השחקנים" actors={filtred} />
    </>
  );
}

export default ActorsPage;
