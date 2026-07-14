import "./Sidebar.css";

function Sidebar() {
    return (
        <section className = "sidebar">
            <button>
               <i className="fa-solid fa-pen-to-square"></i>
            </button>
             <ul className="history">
                <li>thread1</li>
                <li>thread2</li>
                <li>thread3</li>
             </ul>
             <div className = "sign">
                <p>By Arjun Barua &hearts;</p>
             </div>
        </section>
    )
}
export default Sidebar;