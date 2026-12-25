import { Component } from 'react';

// Catches route render / chunk-load failures so the app never dies silently
// or stays stuck on the loading overlay. Resets automatically on navigation.
export default class AppErrorBoundary extends Component {
  state = { error: null, resetKey: this.props.resetKey };

  static getDerivedStateFromError(error) {
    return { error };
  }

  static getDerivedStateFromProps(props, state) {
    if (props.resetKey !== state.resetKey) {
      return { error: null, resetKey: props.resetKey };
    }
    return null;
  }

  componentDidCatch(error, info) {
    console.error('[AppErrorBoundary]', error, info && info.componentStack);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="page-loading" role="alert">
        <div className="page-loading-card">
          <div className="page-loading-texts">
            <h2 className="page-loading-title">Halaman gagal dimuat</h2>
            <p className="page-loading-desc">
              Koneksi ke server terputus atau halaman belum siap. Muat ulang untuk mencoba lagi.
            </p>
          </div>
          <button type="button" className="page-loading-btn" onClick={this.handleReload}>
            Muat ulang
          </button>
        </div>
      </div>
    );
  }
}
