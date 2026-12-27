package handlers

import (
	"context"
	"sync"
)

type Runtime struct {
	mu                 sync.RWMutex
	ctx                context.Context
	language           string
	shouldMinimizeFunc func() bool
	hideWindowFunc     func()
	quitAppFunc        func()
}

func NewRuntime() *Runtime {
	return &Runtime{language: "sr"}
}

func (r *Runtime) SetLanguage(language string) {
	if language == "" {
		return
	}
	r.mu.Lock()
	r.language = language
	r.mu.Unlock()
}

func (r *Runtime) Language() string {
	r.mu.RLock()
	lang := r.language
	r.mu.RUnlock()
	if lang == "" {
		return "sr"
	}
	return lang
}

// DialogLabel picks the Serbian or English label for native OS file dialogs.
func (r *Runtime) DialogLabel(english, serbian string) string {
	if r.Language() == "sr" {
		return serbian
	}
	return english
}

func (r *Runtime) SetContext(ctx context.Context) {
	r.mu.Lock()
	r.ctx = ctx
	r.mu.Unlock()
}

func (r *Runtime) Context() context.Context {
	r.mu.RLock()
	defer r.mu.RUnlock()
	return r.ctx
}

func (r *Runtime) SetWindowCallbacks(shouldMinimize func() bool, hideWindow func(), quitApp func()) {
	r.mu.Lock()
	r.shouldMinimizeFunc = shouldMinimize
	r.hideWindowFunc = hideWindow
	r.quitAppFunc = quitApp
	r.mu.Unlock()
}

func (r *Runtime) ShouldMinimizeToTray() bool {
	r.mu.RLock()
	fn := r.shouldMinimizeFunc
	r.mu.RUnlock()
	return fn != nil && fn()
}

func (r *Runtime) HideWindow() {
	r.mu.RLock()
	fn := r.hideWindowFunc
	r.mu.RUnlock()
	if fn != nil {
		fn()
	}
}

func (r *Runtime) QuitApp() {
	r.mu.RLock()
	fn := r.quitAppFunc
	r.mu.RUnlock()
	if fn != nil {
		fn()
	}
}
