#!/usr/bin/env python3
"""Get schools having the same and specific topic."""

def schools_by_topic(mongo_collection, topic):
    """Returns the list of school having a specifig topic."""
    query = mongo_collection.find({ "topics": topic })
    return list(query)
