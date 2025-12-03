import Left_rightBar from "../../components/left-side-bar/left-side-bar"
import Right_sideBar from "../../components/right-side-bar/right-side-bar"
import "./main-page.css"
import SearchBar from "../../components/search-bar/searchbar"
import members from "../../assets/overview_panel/members.svg"
import playlists from "../../assets/overview_panel/playlists.svg"
import rank from "../../assets/overview_panel/rank.svg"
import tasks from "../../assets/overview_panel/tasks.svg"
import {Chart as ChartJS} from "chart.js/auto"
import {Line} from "react-chartjs-2"
import { FiPlus } from "react-icons/fi";
import { GoUpload } from "react-icons/go";

export default function MainPage() {


    return <div className="main-page-container">
        <Left_rightBar/>
        <main className="main-page">
            <SearchBar></SearchBar>
            <div className="overview-panel">
                <h1>Overview Panel</h1>
                <div className="info-card-row">
                    <div className="info-card-container">
                        <div className="info-card">
                            <div className="info-card-img" style={{gridArea:"box-1"}}>
                                <img src={members}/>
                            </div>
                            <div className="info-card-number" style={{gridArea:"box-2"}}>
                                50
                            </div>
                            <div className="info-card-title" style={{gridArea:"box-3"}}>
                                Members
                            </div>
                        </div>
                    </div>
                    <div className="info-card-container">
                        <div className="info-card">
                            <div className="info-card-img" style={{gridArea:"box-1"}}>
                                <img src={playlists}/>
                            </div>
                            <div className="info-card-number" style={{gridArea:"box-2"}}>
                                50
                            </div>
                            <div className="info-card-title" style={{gridArea:"box-3"}}>
                                Playlists
                            </div>
                        </div>
                    </div>
                    <div className="info-card-container">
                        <div className="info-card">
                            <div className="info-card-img" style={{gridArea:"box-1"}}>
                                <img src={rank}/>
                            </div>
                            <div className="info-card-number" style={{gridArea:"box-2"}}>
                                50
                            </div>
                            <div className="info-card-title" style={{gridArea:"box-3"}}>
                                Ranks
                            </div>
                        </div>
                    </div>
                    <div className="info-card-container">
                        <div className="info-card">
                            <div className="info-card-img" style={{gridArea:"box-1"}}>
                                <img src={tasks}/>
                            </div>
                            <div className="info-card-number" style={{gridArea:"box-2"}}>
                                50
                            </div>
                            <div className="info-card-title" style={{gridArea:"box-3"}}>
                                Active Tasks
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="performance-chart">
                <h1>Points Earned By Each Team This Month</h1>
                <div className="chart">
                    <Line
                        data={{
                            labels: ["Team 1","Team 2","Team 3","Team 4","Team 5","Team 6","Team 7","Team 8","Team 9","Team 10","Team 11","Team 12"],
                            datasets: [
                                {
                                    label: "Points Earned",
                                    data: [67,82,67,61,52,78,67,64,53,90,75,68],
                                    fill:true,
                                    borderColor: "#F7D047",
                            backgroundColor: function (context) {
          const chart = context.chart;
          const { ctx, chartArea } = chart;

          if (!chartArea) {
            return null;
          }

          const gradient = ctx.createLinearGradient(
            0,
            chartArea.top,
            0,
            chartArea.bottom
          );

          gradient.addColorStop(0, "#F7D047");
          gradient.addColorStop(1, "#f7d14704");  

          return gradient;
        },
        tension: 0.3,
                                }
                            ]
                        }}
                        options={{
                            responsive:true,
                            maintainAspectRatio:false,
                            scales:{
                                x:{
                                    grid:{
                                        display:false
                                    }
                                },
                                y:{
                                    beginAtZero:true,
                                    grid:{
                                        display:false
                                    }
                                }
                            }
                        }}
                    />
                </div>
            </div>
            <div className="quick-actions">
                <h1>Quick Actions</h1>
                <div className="action-btn-row">
                    <button className="add-member-btn" style={{backgroundColor:"#c3d9ff71"}}><FiPlus size={15}/>Add Member</button>
                    <button className="add-event-btn" style={{backgroundColor:"#ffd1ab6c"}}><FiPlus size={15}/>Add Event</button>
                    <button className="report-btn" style={{backgroundColor:"#ffa9aa59"}}><GoUpload size={15}/>Upload Report</button>
                    <button className="add-video-btn" style={{backgroundColor:"#e1c9ff57"}}><FiPlus size={15}/>Add Video</button>
                </div>
            </div>
        </main>
        <Right_sideBar/>
    </div>
}