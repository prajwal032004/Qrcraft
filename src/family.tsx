import { ArrowUpRight } from "lucide-react";
import { products, studio } from "./credits";
export function Family() {
  return (
    <section className="family" aria-labelledby="family">
      <div className="wrap">
        <div className="familyHead">
          <h2 id="family">More from the {studio.name}</h2>
          <a href={studio.url} target="_blank" rel="noopener">
            Visit the studio
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        <div className="products swipe">
          {products.map(({ name, logo, host, tagline, about, points }) => (
            <article key={name} className="product">
              <div className="productTop">
                <img src={logo} width="44" height="44" alt="" loading="lazy" />
                <div>
                  <h3>{name}</h3>
                  <span className="host">{host}</span>
                </div>
                <i aria-hidden="true">
                  <ArrowUpRight size={16} />
                </i>
              </div>
              <strong>{tagline}</strong>
              <p>{about}</p>
              <ul>
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <a href={"https://" + host + "/"} target="_blank" rel="noopener">
                Open {name}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
