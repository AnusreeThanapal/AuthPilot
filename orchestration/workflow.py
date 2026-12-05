import logging
from langgraph.graph import StateGraph, END
from schemas.models import AuthPilotState
from orchestration.nodes import (
    intake_node,
    clinical_extractor_node,
    policy_reader_node,
    coverage_assessor_node,
    predictor_and_gaps_node,
    drafter_node,
    verifier_node,
    human_review_checkpoint,
    finalize_node
)

logger = logging.getLogger("graph_workflow")

def build_authpilot_graph():
    graph = StateGraph(AuthPilotState)
    
    # 1. Add Nodes
    graph.add_node("intake", intake_node)
    graph.add_node("clinical_extractor", clinical_extractor_node)
    graph.add_node("policy_reader", policy_reader_node)
    graph.add_node("coverage_assessor", coverage_assessor_node)
    graph.add_node("predictor_and_gaps", predictor_and_gaps_node)
    graph.add_node("drafter", drafter_node)
    graph.add_node("verifier", verifier_node)
    graph.add_node("human_review", human_review_checkpoint)
    graph.add_node("finalize", finalize_node)
    
    # 2. Add Edges
    graph.set_entry_point("intake")
    graph.add_edge("intake", "clinical_extractor")
    graph.add_edge("clinical_extractor", "policy_reader")
    graph.add_edge("policy_reader", "coverage_assessor")
    graph.add_edge("coverage_assessor", "predictor_and_gaps")
    graph.add_edge("predictor_and_gaps", "drafter")
    graph.add_edge("drafter", "verifier")
    graph.add_edge("verifier", "human_review")
    graph.add_edge("human_review", "finalize")
    graph.add_edge("finalize", END)
    
    return graph

# Compiled graph
workflow_graph = build_authpilot_graph().compile()

