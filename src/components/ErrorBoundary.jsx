import { Component } from "react";

/**
 * Top-level Error Boundary — catches any unexpected runtime errors in
 * the React component tree and shows a friendly recovery screen instead
 * of a blank white page.
 */
export default class ErrorBoundary extends Component {
  state = { hasError: false, errorMsg: "" };

  static getDerivedStateFromError(error) {
    return { hasError: true, errorMsg: error?.message || "Unknown error" };
  }

  componentDidCatch(error, info) {
    console.error("[ErrorBoundary] Caught:", error, info);
  }

  handleReload = () => {
    this.setState({ hasError: false, errorMsg: "" });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: "100dvh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "1rem",
            padding: "2rem",
            background: "#0d0d1a",
            color: "#fff",
            textAlign: "center",
            fontFamily: "system-ui, sans-serif",
          }}
        >
          <div style={{ fontSize: "3rem" }}>⚠️</div>
          <h2 style={{ fontSize: "1.4rem", fontWeight: 700, margin: 0 }}>
            Something went wrong
          </h2>
          <p style={{ color: "#aaa", fontSize: "0.9rem", maxWidth: 340, margin: 0 }}>
            {this.state.errorMsg}
          </p>
          <button
            onClick={this.handleReload}
            style={{
              marginTop: "0.5rem",
              padding: "0.75rem 2rem",
              background: "linear-gradient(135deg, #6c63ff, #48cfad)",
              border: "none",
              borderRadius: "2rem",
              color: "#fff",
              fontWeight: 700,
              fontSize: "1rem",
              cursor: "pointer",
            }}
          >
            Reload App
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

