# Events

See what's on in Ashford, Surrey. All times are UK local time.
{{ with .OutputFormats.Get "calendar" }}
Subscribe to every event as an iCalendar feed: {{ .Permalink }}
{{ end }}{{- $cutoff := now.AddDate 0 0 -1 }}
{{- $events := where .Site.RegularPages "Section" "events" }}
{{- $upcoming := (where $events ".Date" "gt" $cutoff).ByDate }}
{{- $past := (where $events ".Date" "le" $cutoff).ByDate.Reverse }}

{{ if $upcoming }}
## Upcoming Events
{{ range $upcoming }}
{{- $mdURL := "" -}}
{{- with .OutputFormats.Get "markdown" }}{{ $mdURL = .Permalink }}{{ end -}}
{{- $status := partial "event-status.html" . -}}
- [{{ .Title }}]({{ $mdURL }}) — {{ .Date.Format "Monday 2 January 2006" }}{{ $end := .Params.endTime }}{{ with .Params.startTime }}, {{ . }}{{ with $end }}–{{ . }}{{ end }}{{ end }}{{ with .Params.location }}, {{ . }}{{ end }}{{ if ne $status.label "Upcoming" }} — **{{ $status.label }}**{{ end }}
{{ end }}
{{ end }}
{{ if $past }}
## Past Events
{{ range $past }}
{{- $mdURL := "" -}}
{{- with .OutputFormats.Get "markdown" }}{{ $mdURL = .Permalink }}{{ end -}}
- [{{ .Title }}]({{ $mdURL }}) — {{ .Date.Format "Monday 2 January 2006" }}{{ if .Params.cancelled }} — **Cancelled**{{ end }}
{{ end }}
{{ end }}
