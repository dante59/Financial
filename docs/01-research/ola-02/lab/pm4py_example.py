"""Illustrative PM4Py workflow; NOT EXECUTED in R04-C (installation blocked).
Synthetic data only. Choose/pin a permitted version and review AGPL/commercial terms.
Run from lab directory. No application or network operations.
"""
from pathlib import Path
import pandas as pd
import pm4py
print("PM4Py", getattr(pm4py, "__version__", "unknown"))
p = Path(__file__).resolve().parent
df = pd.read_csv(p / "events_clean.csv")
df["timestamp"] = pd.to_datetime(df["timestamp"], utc=True)
df = df.sort_values(["case_id", "timestamp", "seq"])
# Truth labels exist only because this is an injected synthetic experiment.
train = df[df["variant"].isin(["V01","V02","V03","V04","V05"])].copy()
bad = df[df["variant"].isin(["V06","V07"])].copy()
def prepare(frame):
    return pm4py.format_dataframe(frame, case_id="case_id", activity_key="activity", timestamp_key="timestamp")
log = prepare(train)
test = prepare(bad)
dfg, starts, ends = pm4py.discover_dfg(log)
print("DFG", dfg, starts, ends)
net, im, fm = pm4py.discover_petri_net_inductive(log)
print("train fitness", pm4py.fitness_token_based_replay(log, net, im, fm))
print("injected contrast", pm4py.conformance_diagnostics_alignments(test, net, im, fm))
# Optional: verify import and semantic mapping before replaying R04-B normative BPMN.
# bpmn = pm4py.read_bpmn(str(p / "../bpmn/FOI-BPMN-002-Factoring-TOBE-REF.bpmn"))
# net_ref, im_ref, fm_ref = pm4py.convert_to_petri_net(bpmn)
# Optional after OCEL schema validation:
# ocel = pm4py.read_ocel2_json(str(p / "FOI-OCEL-001.jsonocel"))
