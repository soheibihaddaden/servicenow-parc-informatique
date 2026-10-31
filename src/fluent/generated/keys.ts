import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: 'b7e77392277349b3877d8fe214299a96'
                    }
                    br_attribution_compteur: {
                        table: 'sys_script'
                        id: '78b52fab60e74e8b85d03e3b6972afd1'
                    }
                    br_attribution_controle: {
                        table: 'sys_script'
                        id: 'a3dba5fdc9c547b8bf45310e3e5e4969'
                    }
                    br_licence_postes: {
                        table: 'sys_script'
                        id: '7b9cca42646246ec9da524119ffea172'
                    }
                    br_materiel_disponibilite: {
                        table: 'sys_script'
                        id: '71dc12aaf4d84bc8846b4ee9dab78f58'
                    }
                    br_materiel_synchro: {
                        table: 'sys_script'
                        id: '1a6d6fc41d8241f6bc82a50896a80826'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '7bc796cb3650454a99e58e43b2cea567'
                    }
                    'src_server_licence-rules_ts': {
                        table: 'sys_module'
                        id: '18057b1cfaf740358d4d03d159521c45'
                    }
                    'src_server_materiel-rules_ts': {
                        table: 'sys_module'
                        id: 'd69aa737cbee4eb59b91aa24b4fb5ecb'
                    }
                }
                composite: [
                    {
                        table: 'sys_documentation'
                        id: '02fa5bf70531402fbc1be76a500a4b72'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'warranty_end'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '0875eb9d8f214e36b84331011d59afe8'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0bff79d1d1534079afa3239cb4079e87'
                        key: {
                            name: 'x_parc_info_licence'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '13013fd4d28b46fdb60da433e9332191'
                        key: {
                            name: 'x_parc_info_attribution'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1772a9f13a8e4894a3262aa8c87039e2'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'assigned_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1ce3e8062482451faa0065a2d3b996c3'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1efb88f0e343436eb45d0e782ccce63a'
                        key: {
                            name: 'x_parc_info_licence'
                            element: 'expiration_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '21da463e8f694aa581ce5393bd3dd3fd'
                        key: {
                            name: 'x_parc_info_licence'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2acd058b0d4e4badbc0019510bb59e8f'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'purchase_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2bab1837cad04ca1a1d0ca77a55dbead'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'assigned_to'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3ec2b7ac898640c2a864dd61f92ace71'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'status'
                            value: 'in_stock'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '419fef8f8f9c40c98a71f96c6f7b20dc'
                        key: {
                            name: 'x_parc_info_licence'
                            element: 'total_seats'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '44777891da564d389c05ef3a351c87f5'
                        key: {
                            name: 'x_parc_info_licence'
                            element: 'used_seats'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '486b40c503d0488da0d429ce1cf6a756'
                        key: {
                            name: 'x_parc_info_materiel'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4884756ae86b434287d976769cc321b5'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'assigned_to'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4b66277f1a0c400db1fbb2bea7b8864b'
                        key: {
                            name: 'x_parc_info_licence'
                            element: 'vendor'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4b6edbf7168a4ff5acde0dfa3f4529dd'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'status'
                            value: 'retired'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '4ded05738e17453bad7e567b244b3768'
                        key: {
                            role: {
                                id: '5c8c653afd1f4557b46077e5da9d472b'
                                key: {
                                    name: 'x_parc_info.manager'
                                }
                            }
                            contains: {
                                id: 'cdbe27643a744328befe525d40dfb6f2'
                                key: {
                                    name: 'x_parc_info.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4f12509e102d441fb99b13d0150d4fba'
                        key: {
                            name: 'x_parc_info_licence'
                            element: 'vendor'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '558c9b0f6eee4066868c391daef32708'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '588ca33845f044498bd386a138fe30b4'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'status'
                            value: 'assigned'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5c3c659e863a4015a18ac49bec3811fc'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'assigned_on'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '5c8c653afd1f4557b46077e5da9d472b'
                        key: {
                            name: 'x_parc_info.manager'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6793188e4f4643ef94a1660694a53c0b'
                        key: {
                            name: 'x_parc_info_attribution'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '686cc53e43b7415ebdd8eccb073840ce'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '69ab475b7e3e43a89c4610ee995924dc'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '6aa8aea66df94356ac195e379c4109d5'
                        key: {
                            category: 'x_parc_info_materiel'
                            prefix: 'MAT'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6d2c8820aa104d81bbd2fe2e803025b9'
                        key: {
                            name: 'x_parc_info_attribution'
                            element: 'assigned_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '6fac174ce28b41efbc292fe7e0bd1c71'
                        key: {
                            name: 'x_parc_info_attribution'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '70997064d351432ab9547f708c7bc94a'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'purchase_date'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '734257d3db174a1eb09710b6dcedde29'
                        key: {
                            name: 'x_parc_info_licence'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '807a4bd097c341e6970c80173c04570a'
                        key: {
                            name: 'x_parc_info_attribution'
                            element: 'assigned_to'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8d4b24c2f0a24e9498954c86ce20a958'
                        key: {
                            name: 'x_parc_info_licence'
                            element: 'total_seats'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '90d215ead1e14271a05fd3a92e00f6c1'
                        key: {
                            name: 'x_parc_info_licence'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9c4c730fa22b4434b86bac5e59692c53'
                        key: {
                            name: 'x_parc_info_licence'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a3bfbbc3b6934609a1d527eac1795713'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'warranty_end'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ac5dc336f281498bbd35df64b2e8e13a'
                        key: {
                            name: 'x_parc_info_licence'
                            element: 'used_seats'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ac5ddc14097c499e85fd0bc1843a2bfd'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bcf1b67f5da746e48c264c6ab031a194'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'be40221c062a4e08853c6c4040c0f07a'
                        key: {
                            name: 'x_parc_info_attribution'
                            element: 'licence'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'bf7695d940d2488d9f856ce5fb3500cd'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'type'
                            value: 'desktop'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c10be3647757493fb2224d6e6e8a2744'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c76df74d8a464c0fa56737dadb2b5098'
                        key: {
                            name: 'x_parc_info_attribution'
                            element: 'assigned_on'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'caff610f85df48d2aa9760cf72f38a5a'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'type'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cd73ccf121b94fedb2d716ea7184f8b5'
                        key: {
                            name: 'x_parc_info_attribution'
                            element: 'assigned_to'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'cdbe27643a744328befe525d40dfb6f2'
                        key: {
                            name: 'x_parc_info.user'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ce8aad780fb14ac897b7ffeca961ec0a'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'serial_number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd16bd43fa23d4dbea085957026540e62'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd1d18bd3b1ac46538434654e4eea7b13'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd5c0b06df61f4cfcbe38fa90aa913dcb'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'd87c48351e29441fabc519b42dcbe20b'
                        key: {
                            name: 'x_parc_info_materiel'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'db30678a93794f1694148309397290c3'
                        key: {
                            name: 'x_parc_info_licence'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'dec203b169df4e7c9186925941c37b12'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'notes'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e1317cd7a0324a28ad710dd072a630da'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'type'
                            value: 'monitor'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e5445abdb2b14b18b65740dd36e94bac'
                        key: {
                            name: 'x_parc_info_attribution'
                            element: 'licence'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'e61786074c2b4a828c2adad4f0088821'
                        key: {
                            name: 'x_parc_info_attribution'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ee6abeb3eaae4c14914b22f6291dd64c'
                        key: {
                            name: 'x_parc_info_licence'
                            element: 'expiration_date'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f11b1a840fb149ee824b5b7e068d8d37'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f1b95fdc30d945c7afb0aad63458539f'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'status'
                            value: 'in_repair'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f8314339089b4d09a1587cfe3f654891'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'type'
                            value: 'laptop'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fc7a943dc35942dbad9d5a696ad47d2a'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'serial_number'
                        }
                    },
                ]
            }
        }
    }
}
