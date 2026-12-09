COUNT="$1"
NODE_PID=$(systemctl show -p MainPID --value geotracker)
echo "# node_pid=$NODE_PID count=$COUNT"
vmstat -t -n 5 "$COUNT" &
for i in $(seq 1 "$COUNT"); do
  RSS=$(ps -o rss= -p "$NODE_PID" | tr -d " ")
  echo "RSS $(date +%s) ${RSS:-NA}"
  sleep 5
done
wait
