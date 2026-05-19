import "../assets/Roosty.css";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

function RoostySection() {
  const { t } = useTranslation();

  return (
    <section className="RoostySection spawn-anim">
      <div className="content">
        <div className="header">
          <h2>
            ROOSTY<span>.</span>
          </h2>
          <p className="subtitle">Micro-SaaS & B2B Solutions Portfolio</p>
        </div>

        <div className="saas-grid">
          <div className="saas-card">
            <h3>Snaitur Manager</h3>
            <p>
              Plataforma integral de logística orientada a agencias de turismo y
              transporte privado. Gestión de viajes, manifiestos y sistema
              financiero integrado.
            </p>
            <ul className="saas-tags">
              <li>React</li>
              <li>Node.js</li>
              <li>Logistics</li>
            </ul>
          </div>

          <div className="saas-card">
            <h3>Copa de Leche</h3>
            <p>
              Aplicación web para la gestión de recursos en instituciones
              educativas. Control estricto de inventario de cocina y emisión de
              planillas de consumo.
            </p>
            <ul className="saas-tags">
              <li>Spring Boot</li>
              <li>MySQL</li>
              <li>Management</li>
            </ul>
          </div>

          <div className="saas-card">
            <h3>Nexo POS</h3>
            <p>
              Sistema comercial enfocado en kioscos y minimarkets. Gestión de
              inventario, punto de venta y control de deudas con modelo de
              acceso Lifetime Deal.
            </p>
            <ul className="saas-tags">
              <li>Full-Stack</li>
              <li>B2B</li>
              <li>LTD</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default RoostySection;
