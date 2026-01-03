import React, { Component } from "react";

// class-based component
class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: "Akinwale Akinlami",
        bio: "Creative video editor and software developer passionate about tech and storytelling.",
        imgSrc: "https://media.licdn.com/dms/image/v2/D4D03AQHpah93-KPbmg/profile-displayphoto-shrink_200_200/B4DZYHfTmmHsAY-/0/1743882371518?e=1769040000&v=beta&t=57N1w0kdyoYhfiKSacbJX7lWSX7ltVlBSx2Z3KDdeF8",
        profession: "Video Editor & Software Developer",
      },
      shows: false,
      timeInterval: 0,
    };
  }

  // Lifecycle method to start the timer
  componentDidMount() {
    this.intervalId = setInterval(() => {
      this.setState((prevState) => ({
        timeInterval: prevState.timeInterval + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.intervalId);
  }

  // Method to toggle profile visibility
  toggleShow = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows,
    }));
  };

  render() {
    const { person, shows, timeInterval } = this.state;

    return (
      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <h1>Profile App</h1>

        <button
          onClick={this.toggleShow}
          style={{
            padding: "10px 20px",
            marginBottom: "20px",
            cursor: "pointer",
          }}
        >
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        <p>
          <strong>Time since component mounted:</strong> {timeInterval} seconds
        </p>

        {shows && (
          <div
            style={{
              border: "1px solid #ccc",
              width: "300px",
              margin: "20px auto",
              padding: "20px",
              borderRadius: "10px",
              boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
            }}
          >
            <img
              src={person.imgSrc}
              alt="profile"
              style={{ width: "200px", borderRadius: "10px" }}
            />
            <h2>{person.fullName}</h2>
            <p>{person.bio}</p>
            <p>
              <strong>Profession:</strong> {person.profession}
            </p>
          </div>
        )}
      </div>
    );
  }
}
export default App;