# {{ .Title }}

{{ $status := partial "event-status.html" . -}}
- **Status:** {{ $status.label }}
- **Date:** {{ .Date.Format "Monday 2 January 2006" }}
{{- with .Params.startTime }}
- **Time:** {{ . }}{{ with $.Params.endTime }}–{{ . }}{{ end }}
{{- end }}
{{- with .Params.location }}
- **Location:** {{ . }}
{{- end }}
{{- with .Params.organiser }}
- **Organiser:** {{ . }}
{{- end }}

{{ partial "markdown-body.md" . }}
