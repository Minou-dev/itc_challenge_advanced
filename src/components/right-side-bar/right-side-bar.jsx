import "./right-side-bar.css"
import fire_streak from "../../assets/profile/fire_streak.svg"
import rank from "../../assets/profile/rank_badge.svg"
import notif from "../../assets/profile/notif.svg"
import calender from "../../assets/profile/date.svg"
import major from "../../assets/profile/major.svg"
import team_icon from "../../assets/overview_panel/members.svg"
import event from "../../assets/profile/management_hub/events.svg"
import reports from "../../assets/profile/management_hub/reports.svg"
import content from "../../assets/profile/management_hub/content.svg"
import default_pfp from "../../assets/overview_panel/playlists.svg"

export default function Right_sideBar() {


    return <section className="right-side-bar">
        <section className="profile-section">
            <div className="notification">
                <div className="team-name">
                    <div className="team-icon"></div>
                    <p>leader name</p>
                </div>
                <div className="badges">
                    <div className="badge-info">
                        <img src={rank}/>
                        <p>5</p>
                    </div>
                    <div className="badge-info">
                        <img src={fire_streak}/>
                        <p>5</p>
                    </div>
                    <div className="badge-info">
                        <img src={notif}/>
                        <p>5</p>
                    </div>
                </div>
            </div>
            <div className="background-img">
                <div className="profile-img">
                    <img src={default_pfp} />
                </div>
            </div>
            <h2>Leader Name</h2>
            <p className="handle">@user_name_handle</p>
            <p className="leader-role">designer / manager</p>
            <div className="joined-major-container">
                <div className="join-date">
                    <img src={calender} />
                    <p>joined September 2025</p>
                </div>
                <div className="major">
                    <img src={major} />
                    <p>Computer Science</p>
                </div>
            </div>
        </section>
        <div className="team-progress">
            <h2>Team Level Progress</h2>
            <progress value={70} max={100}></progress>
        </div>
        <div className="management-hub-container">
            <h2>Management Hub</h2>
            <div className="management-hub">
                <div className="hub" id="team-hub">
                    <div className="hub-icon">
                        <img src={team_icon} />
                    </div>
                    <div className="hub-name">
                        Manage Team
                    </div>
                </div>
                <div className="hub" id="event-hub">
                    <div className="hub-icon">
                        <img src={event} />
                    </div>
                    <div className="hub-name">
                        Manage Events
                    </div>
                </div>
                <div className="hub" id="report-hub">
                    <div className="hub-icon">
                        <img src={reports} />
                    </div>
                    <div className="hub-name">
                        Manage Reports
                    </div>
                </div>
                <div className="hub" id="content-hub">
                    <div className="hub-icon">
                        <img src={content} />
                    </div>
                    <div className="hub-name">
                        Manage Content
                    </div>
                </div>
            </div>
        </div>
    </section>
}