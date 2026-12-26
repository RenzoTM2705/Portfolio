import { Component, type ReactNode } from 'react'

type Props = { children: ReactNode; fallback?: ReactNode; onError?: () => void }

/** Si una escena 3D falla (GPU, red), se conserva la versión HTML de la sección. */
export class SceneBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch() {
    this.props.onError?.()
  }

  render() {
    return this.state.failed ? (this.props.fallback ?? null) : this.props.children
  }
}
