import React, { Component } from 'react';

class Counter extends Component {
  state = {
    count: 0
  };

  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  decrement = () => {
    this.setState({ count: this.state.count - 1 });
  };

  reset = () => {
    this.setState({ count: 0 });
  };

  render() {
    return (
      <div className="counter">
        <h2>Counter: {this.state.count}</h2>
        <div className="button-group">
          <button onClick={this.decrement} className="btn btn-decrement">
            Decrement
          </button>
          <button onClick={this.reset} className="btn btn-reset">
            Reset
          </button>
          <button onClick={this.increment} className="btn btn-increment">
            Increment
          </button>
        </div>
      </div>
    );
  }
}

export default Counter;