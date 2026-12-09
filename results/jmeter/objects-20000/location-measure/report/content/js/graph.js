/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 43.0, "minX": 0.0, "maxY": 2662.0, "series": [{"data": [[0.0, 43.0], [0.1, 56.0], [0.2, 61.0], [0.3, 66.0], [0.4, 69.0], [0.5, 73.0], [0.6, 76.0], [0.7, 79.0], [0.8, 83.0], [0.9, 88.0], [1.0, 95.0], [1.1, 102.0], [1.2, 116.0], [1.3, 126.0], [1.4, 136.0], [1.5, 143.0], [1.6, 153.0], [1.7, 159.0], [1.8, 163.0], [1.9, 166.0], [2.0, 169.0], [2.1, 171.0], [2.2, 173.0], [2.3, 175.0], [2.4, 179.0], [2.5, 182.0], [2.6, 184.0], [2.7, 186.0], [2.8, 188.0], [2.9, 192.0], [3.0, 194.0], [3.1, 196.0], [3.2, 199.0], [3.3, 201.0], [3.4, 203.0], [3.5, 205.0], [3.6, 207.0], [3.7, 208.0], [3.8, 209.0], [3.9, 211.0], [4.0, 212.0], [4.1, 214.0], [4.2, 214.0], [4.3, 215.0], [4.4, 215.0], [4.5, 216.0], [4.6, 216.0], [4.7, 217.0], [4.8, 218.0], [4.9, 219.0], [5.0, 219.0], [5.1, 221.0], [5.2, 221.0], [5.3, 222.0], [5.4, 222.0], [5.5, 223.0], [5.6, 223.0], [5.7, 224.0], [5.8, 224.0], [5.9, 225.0], [6.0, 225.0], [6.1, 226.0], [6.2, 226.0], [6.3, 227.0], [6.4, 227.0], [6.5, 228.0], [6.6, 228.0], [6.7, 228.0], [6.8, 229.0], [6.9, 229.0], [7.0, 230.0], [7.1, 230.0], [7.2, 231.0], [7.3, 231.0], [7.4, 231.0], [7.5, 231.0], [7.6, 232.0], [7.7, 232.0], [7.8, 233.0], [7.9, 233.0], [8.0, 233.0], [8.1, 234.0], [8.2, 234.0], [8.3, 234.0], [8.4, 235.0], [8.5, 235.0], [8.6, 235.0], [8.7, 235.0], [8.8, 236.0], [8.9, 236.0], [9.0, 236.0], [9.1, 237.0], [9.2, 237.0], [9.3, 237.0], [9.4, 237.0], [9.5, 238.0], [9.6, 238.0], [9.7, 239.0], [9.8, 239.0], [9.9, 239.0], [10.0, 239.0], [10.1, 240.0], [10.2, 240.0], [10.3, 240.0], [10.4, 241.0], [10.5, 241.0], [10.6, 241.0], [10.7, 242.0], [10.8, 242.0], [10.9, 242.0], [11.0, 242.0], [11.1, 243.0], [11.2, 243.0], [11.3, 243.0], [11.4, 243.0], [11.5, 243.0], [11.6, 244.0], [11.7, 244.0], [11.8, 244.0], [11.9, 244.0], [12.0, 244.0], [12.1, 245.0], [12.2, 245.0], [12.3, 245.0], [12.4, 245.0], [12.5, 245.0], [12.6, 246.0], [12.7, 246.0], [12.8, 246.0], [12.9, 246.0], [13.0, 246.0], [13.1, 247.0], [13.2, 247.0], [13.3, 247.0], [13.4, 248.0], [13.5, 248.0], [13.6, 248.0], [13.7, 248.0], [13.8, 248.0], [13.9, 249.0], [14.0, 249.0], [14.1, 249.0], [14.2, 250.0], [14.3, 250.0], [14.4, 250.0], [14.5, 250.0], [14.6, 251.0], [14.7, 251.0], [14.8, 251.0], [14.9, 251.0], [15.0, 252.0], [15.1, 252.0], [15.2, 252.0], [15.3, 253.0], [15.4, 253.0], [15.5, 253.0], [15.6, 253.0], [15.7, 254.0], [15.8, 254.0], [15.9, 254.0], [16.0, 254.0], [16.1, 254.0], [16.2, 255.0], [16.3, 255.0], [16.4, 255.0], [16.5, 255.0], [16.6, 255.0], [16.7, 256.0], [16.8, 256.0], [16.9, 256.0], [17.0, 256.0], [17.1, 256.0], [17.2, 257.0], [17.3, 257.0], [17.4, 257.0], [17.5, 257.0], [17.6, 257.0], [17.7, 258.0], [17.8, 258.0], [17.9, 258.0], [18.0, 258.0], [18.1, 259.0], [18.2, 259.0], [18.3, 259.0], [18.4, 259.0], [18.5, 260.0], [18.6, 260.0], [18.7, 260.0], [18.8, 260.0], [18.9, 260.0], [19.0, 261.0], [19.1, 261.0], [19.2, 261.0], [19.3, 261.0], [19.4, 261.0], [19.5, 262.0], [19.6, 262.0], [19.7, 262.0], [19.8, 262.0], [19.9, 263.0], [20.0, 263.0], [20.1, 263.0], [20.2, 263.0], [20.3, 264.0], [20.4, 264.0], [20.5, 264.0], [20.6, 264.0], [20.7, 265.0], [20.8, 265.0], [20.9, 265.0], [21.0, 265.0], [21.1, 266.0], [21.2, 266.0], [21.3, 266.0], [21.4, 267.0], [21.5, 267.0], [21.6, 267.0], [21.7, 268.0], [21.8, 268.0], [21.9, 268.0], [22.0, 269.0], [22.1, 269.0], [22.2, 270.0], [22.3, 270.0], [22.4, 270.0], [22.5, 270.0], [22.6, 271.0], [22.7, 271.0], [22.8, 271.0], [22.9, 271.0], [23.0, 272.0], [23.1, 272.0], [23.2, 272.0], [23.3, 273.0], [23.4, 273.0], [23.5, 273.0], [23.6, 273.0], [23.7, 274.0], [23.8, 274.0], [23.9, 274.0], [24.0, 274.0], [24.1, 275.0], [24.2, 275.0], [24.3, 275.0], [24.4, 275.0], [24.5, 276.0], [24.6, 276.0], [24.7, 277.0], [24.8, 277.0], [24.9, 277.0], [25.0, 277.0], [25.1, 278.0], [25.2, 278.0], [25.3, 278.0], [25.4, 279.0], [25.5, 279.0], [25.6, 279.0], [25.7, 279.0], [25.8, 280.0], [25.9, 280.0], [26.0, 280.0], [26.1, 281.0], [26.2, 281.0], [26.3, 281.0], [26.4, 281.0], [26.5, 282.0], [26.6, 282.0], [26.7, 282.0], [26.8, 283.0], [26.9, 283.0], [27.0, 283.0], [27.1, 283.0], [27.2, 284.0], [27.3, 284.0], [27.4, 284.0], [27.5, 285.0], [27.6, 285.0], [27.7, 285.0], [27.8, 286.0], [27.9, 286.0], [28.0, 286.0], [28.1, 287.0], [28.2, 287.0], [28.3, 287.0], [28.4, 288.0], [28.5, 288.0], [28.6, 288.0], [28.7, 289.0], [28.8, 289.0], [28.9, 290.0], [29.0, 290.0], [29.1, 290.0], [29.2, 291.0], [29.3, 291.0], [29.4, 291.0], [29.5, 292.0], [29.6, 292.0], [29.7, 292.0], [29.8, 292.0], [29.9, 293.0], [30.0, 293.0], [30.1, 293.0], [30.2, 294.0], [30.3, 294.0], [30.4, 294.0], [30.5, 295.0], [30.6, 295.0], [30.7, 295.0], [30.8, 296.0], [30.9, 296.0], [31.0, 297.0], [31.1, 297.0], [31.2, 297.0], [31.3, 298.0], [31.4, 298.0], [31.5, 298.0], [31.6, 299.0], [31.7, 299.0], [31.8, 299.0], [31.9, 300.0], [32.0, 300.0], [32.1, 300.0], [32.2, 300.0], [32.3, 301.0], [32.4, 301.0], [32.5, 301.0], [32.6, 302.0], [32.7, 302.0], [32.8, 302.0], [32.9, 303.0], [33.0, 303.0], [33.1, 303.0], [33.2, 303.0], [33.3, 304.0], [33.4, 304.0], [33.5, 304.0], [33.6, 305.0], [33.7, 305.0], [33.8, 305.0], [33.9, 306.0], [34.0, 306.0], [34.1, 306.0], [34.2, 306.0], [34.3, 307.0], [34.4, 307.0], [34.5, 308.0], [34.6, 308.0], [34.7, 308.0], [34.8, 309.0], [34.9, 309.0], [35.0, 309.0], [35.1, 310.0], [35.2, 310.0], [35.3, 310.0], [35.4, 310.0], [35.5, 311.0], [35.6, 311.0], [35.7, 311.0], [35.8, 312.0], [35.9, 312.0], [36.0, 313.0], [36.1, 313.0], [36.2, 314.0], [36.3, 314.0], [36.4, 314.0], [36.5, 315.0], [36.6, 315.0], [36.7, 316.0], [36.8, 316.0], [36.9, 316.0], [37.0, 317.0], [37.1, 317.0], [37.2, 317.0], [37.3, 318.0], [37.4, 318.0], [37.5, 319.0], [37.6, 319.0], [37.7, 320.0], [37.8, 320.0], [37.9, 321.0], [38.0, 321.0], [38.1, 321.0], [38.2, 322.0], [38.3, 322.0], [38.4, 323.0], [38.5, 323.0], [38.6, 323.0], [38.7, 324.0], [38.8, 324.0], [38.9, 325.0], [39.0, 325.0], [39.1, 325.0], [39.2, 326.0], [39.3, 326.0], [39.4, 326.0], [39.5, 327.0], [39.6, 327.0], [39.7, 328.0], [39.8, 328.0], [39.9, 328.0], [40.0, 329.0], [40.1, 329.0], [40.2, 329.0], [40.3, 330.0], [40.4, 330.0], [40.5, 331.0], [40.6, 331.0], [40.7, 331.0], [40.8, 332.0], [40.9, 332.0], [41.0, 333.0], [41.1, 333.0], [41.2, 334.0], [41.3, 334.0], [41.4, 334.0], [41.5, 335.0], [41.6, 335.0], [41.7, 336.0], [41.8, 336.0], [41.9, 336.0], [42.0, 337.0], [42.1, 337.0], [42.2, 338.0], [42.3, 338.0], [42.4, 338.0], [42.5, 339.0], [42.6, 339.0], [42.7, 340.0], [42.8, 340.0], [42.9, 341.0], [43.0, 341.0], [43.1, 342.0], [43.2, 342.0], [43.3, 343.0], [43.4, 343.0], [43.5, 343.0], [43.6, 344.0], [43.7, 344.0], [43.8, 345.0], [43.9, 345.0], [44.0, 345.0], [44.1, 346.0], [44.2, 346.0], [44.3, 347.0], [44.4, 347.0], [44.5, 348.0], [44.6, 348.0], [44.7, 349.0], [44.8, 349.0], [44.9, 350.0], [45.0, 350.0], [45.1, 350.0], [45.2, 351.0], [45.3, 351.0], [45.4, 351.0], [45.5, 352.0], [45.6, 352.0], [45.7, 353.0], [45.8, 353.0], [45.9, 353.0], [46.0, 354.0], [46.1, 354.0], [46.2, 355.0], [46.3, 355.0], [46.4, 356.0], [46.5, 356.0], [46.6, 357.0], [46.7, 357.0], [46.8, 358.0], [46.9, 358.0], [47.0, 358.0], [47.1, 359.0], [47.2, 359.0], [47.3, 360.0], [47.4, 360.0], [47.5, 361.0], [47.6, 361.0], [47.7, 362.0], [47.8, 362.0], [47.9, 362.0], [48.0, 363.0], [48.1, 363.0], [48.2, 364.0], [48.3, 364.0], [48.4, 365.0], [48.5, 365.0], [48.6, 366.0], [48.7, 366.0], [48.8, 367.0], [48.9, 367.0], [49.0, 367.0], [49.1, 368.0], [49.2, 369.0], [49.3, 369.0], [49.4, 369.0], [49.5, 370.0], [49.6, 371.0], [49.7, 371.0], [49.8, 372.0], [49.9, 372.0], [50.0, 373.0], [50.1, 373.0], [50.2, 373.0], [50.3, 374.0], [50.4, 374.0], [50.5, 375.0], [50.6, 375.0], [50.7, 376.0], [50.8, 377.0], [50.9, 377.0], [51.0, 378.0], [51.1, 378.0], [51.2, 379.0], [51.3, 379.0], [51.4, 380.0], [51.5, 381.0], [51.6, 381.0], [51.7, 381.0], [51.8, 382.0], [51.9, 382.0], [52.0, 383.0], [52.1, 383.0], [52.2, 384.0], [52.3, 384.0], [52.4, 385.0], [52.5, 385.0], [52.6, 386.0], [52.7, 386.0], [52.8, 387.0], [52.9, 387.0], [53.0, 388.0], [53.1, 389.0], [53.2, 389.0], [53.3, 390.0], [53.4, 390.0], [53.5, 391.0], [53.6, 391.0], [53.7, 392.0], [53.8, 392.0], [53.9, 393.0], [54.0, 394.0], [54.1, 394.0], [54.2, 395.0], [54.3, 396.0], [54.4, 397.0], [54.5, 397.0], [54.6, 398.0], [54.7, 398.0], [54.8, 399.0], [54.9, 400.0], [55.0, 400.0], [55.1, 401.0], [55.2, 402.0], [55.3, 403.0], [55.4, 403.0], [55.5, 404.0], [55.6, 405.0], [55.7, 405.0], [55.8, 406.0], [55.9, 407.0], [56.0, 408.0], [56.1, 408.0], [56.2, 408.0], [56.3, 409.0], [56.4, 410.0], [56.5, 410.0], [56.6, 411.0], [56.7, 412.0], [56.8, 413.0], [56.9, 413.0], [57.0, 414.0], [57.1, 414.0], [57.2, 415.0], [57.3, 415.0], [57.4, 416.0], [57.5, 417.0], [57.6, 417.0], [57.7, 418.0], [57.8, 418.0], [57.9, 419.0], [58.0, 419.0], [58.1, 420.0], [58.2, 421.0], [58.3, 422.0], [58.4, 422.0], [58.5, 423.0], [58.6, 424.0], [58.7, 424.0], [58.8, 425.0], [58.9, 426.0], [59.0, 427.0], [59.1, 428.0], [59.2, 428.0], [59.3, 429.0], [59.4, 429.0], [59.5, 430.0], [59.6, 431.0], [59.7, 432.0], [59.8, 433.0], [59.9, 433.0], [60.0, 434.0], [60.1, 434.0], [60.2, 435.0], [60.3, 436.0], [60.4, 436.0], [60.5, 437.0], [60.6, 437.0], [60.7, 438.0], [60.8, 439.0], [60.9, 440.0], [61.0, 440.0], [61.1, 441.0], [61.2, 442.0], [61.3, 442.0], [61.4, 443.0], [61.5, 444.0], [61.6, 444.0], [61.7, 445.0], [61.8, 445.0], [61.9, 446.0], [62.0, 446.0], [62.1, 447.0], [62.2, 447.0], [62.3, 448.0], [62.4, 449.0], [62.5, 449.0], [62.6, 450.0], [62.7, 451.0], [62.8, 451.0], [62.9, 452.0], [63.0, 453.0], [63.1, 454.0], [63.2, 454.0], [63.3, 455.0], [63.4, 456.0], [63.5, 456.0], [63.6, 457.0], [63.7, 457.0], [63.8, 458.0], [63.9, 459.0], [64.0, 460.0], [64.1, 460.0], [64.2, 461.0], [64.3, 462.0], [64.4, 463.0], [64.5, 463.0], [64.6, 463.0], [64.7, 464.0], [64.8, 464.0], [64.9, 465.0], [65.0, 466.0], [65.1, 467.0], [65.2, 468.0], [65.3, 468.0], [65.4, 469.0], [65.5, 470.0], [65.6, 470.0], [65.7, 471.0], [65.8, 472.0], [65.9, 473.0], [66.0, 474.0], [66.1, 474.0], [66.2, 475.0], [66.3, 475.0], [66.4, 476.0], [66.5, 477.0], [66.6, 478.0], [66.7, 478.0], [66.8, 479.0], [66.9, 480.0], [67.0, 480.0], [67.1, 481.0], [67.2, 482.0], [67.3, 482.0], [67.4, 483.0], [67.5, 483.0], [67.6, 484.0], [67.7, 484.0], [67.8, 485.0], [67.9, 486.0], [68.0, 486.0], [68.1, 487.0], [68.2, 488.0], [68.3, 489.0], [68.4, 489.0], [68.5, 490.0], [68.6, 491.0], [68.7, 492.0], [68.8, 492.0], [68.9, 493.0], [69.0, 494.0], [69.1, 495.0], [69.2, 496.0], [69.3, 497.0], [69.4, 498.0], [69.5, 498.0], [69.6, 499.0], [69.7, 500.0], [69.8, 500.0], [69.9, 501.0], [70.0, 502.0], [70.1, 503.0], [70.2, 504.0], [70.3, 504.0], [70.4, 505.0], [70.5, 506.0], [70.6, 507.0], [70.7, 508.0], [70.8, 509.0], [70.9, 510.0], [71.0, 511.0], [71.1, 512.0], [71.2, 512.0], [71.3, 513.0], [71.4, 514.0], [71.5, 514.0], [71.6, 516.0], [71.7, 516.0], [71.8, 517.0], [71.9, 518.0], [72.0, 519.0], [72.1, 520.0], [72.2, 521.0], [72.3, 521.0], [72.4, 522.0], [72.5, 523.0], [72.6, 524.0], [72.7, 525.0], [72.8, 525.0], [72.9, 526.0], [73.0, 527.0], [73.1, 527.0], [73.2, 528.0], [73.3, 529.0], [73.4, 530.0], [73.5, 530.0], [73.6, 531.0], [73.7, 531.0], [73.8, 532.0], [73.9, 533.0], [74.0, 534.0], [74.1, 535.0], [74.2, 535.0], [74.3, 536.0], [74.4, 537.0], [74.5, 538.0], [74.6, 539.0], [74.7, 539.0], [74.8, 540.0], [74.9, 540.0], [75.0, 541.0], [75.1, 541.0], [75.2, 542.0], [75.3, 543.0], [75.4, 544.0], [75.5, 544.0], [75.6, 545.0], [75.7, 545.0], [75.8, 546.0], [75.9, 547.0], [76.0, 547.0], [76.1, 547.0], [76.2, 548.0], [76.3, 549.0], [76.4, 549.0], [76.5, 550.0], [76.6, 551.0], [76.7, 551.0], [76.8, 552.0], [76.9, 552.0], [77.0, 553.0], [77.1, 554.0], [77.2, 554.0], [77.3, 555.0], [77.4, 556.0], [77.5, 556.0], [77.6, 557.0], [77.7, 558.0], [77.8, 559.0], [77.9, 559.0], [78.0, 560.0], [78.1, 561.0], [78.2, 562.0], [78.3, 562.0], [78.4, 563.0], [78.5, 563.0], [78.6, 564.0], [78.7, 565.0], [78.8, 566.0], [78.9, 567.0], [79.0, 568.0], [79.1, 568.0], [79.2, 570.0], [79.3, 570.0], [79.4, 571.0], [79.5, 572.0], [79.6, 573.0], [79.7, 573.0], [79.8, 574.0], [79.9, 575.0], [80.0, 576.0], [80.1, 576.0], [80.2, 577.0], [80.3, 578.0], [80.4, 579.0], [80.5, 580.0], [80.6, 581.0], [80.7, 582.0], [80.8, 583.0], [80.9, 584.0], [81.0, 584.0], [81.1, 585.0], [81.2, 585.0], [81.3, 586.0], [81.4, 587.0], [81.5, 588.0], [81.6, 589.0], [81.7, 589.0], [81.8, 590.0], [81.9, 590.0], [82.0, 592.0], [82.1, 592.0], [82.2, 593.0], [82.3, 593.0], [82.4, 594.0], [82.5, 595.0], [82.6, 596.0], [82.7, 596.0], [82.8, 597.0], [82.9, 598.0], [83.0, 598.0], [83.1, 599.0], [83.2, 600.0], [83.3, 600.0], [83.4, 601.0], [83.5, 602.0], [83.6, 603.0], [83.7, 603.0], [83.8, 604.0], [83.9, 604.0], [84.0, 605.0], [84.1, 606.0], [84.2, 606.0], [84.3, 607.0], [84.4, 608.0], [84.5, 608.0], [84.6, 609.0], [84.7, 609.0], [84.8, 610.0], [84.9, 611.0], [85.0, 611.0], [85.1, 612.0], [85.2, 613.0], [85.3, 613.0], [85.4, 614.0], [85.5, 614.0], [85.6, 615.0], [85.7, 616.0], [85.8, 617.0], [85.9, 618.0], [86.0, 618.0], [86.1, 619.0], [86.2, 619.0], [86.3, 620.0], [86.4, 621.0], [86.5, 621.0], [86.6, 623.0], [86.7, 624.0], [86.8, 625.0], [86.9, 626.0], [87.0, 627.0], [87.1, 628.0], [87.2, 629.0], [87.3, 630.0], [87.4, 631.0], [87.5, 631.0], [87.6, 632.0], [87.7, 633.0], [87.8, 634.0], [87.9, 635.0], [88.0, 636.0], [88.1, 637.0], [88.2, 637.0], [88.3, 638.0], [88.4, 639.0], [88.5, 640.0], [88.6, 641.0], [88.7, 642.0], [88.8, 643.0], [88.9, 644.0], [89.0, 645.0], [89.1, 646.0], [89.2, 646.0], [89.3, 647.0], [89.4, 648.0], [89.5, 648.0], [89.6, 649.0], [89.7, 650.0], [89.8, 651.0], [89.9, 652.0], [90.0, 653.0], [90.1, 653.0], [90.2, 654.0], [90.3, 654.0], [90.4, 655.0], [90.5, 656.0], [90.6, 657.0], [90.7, 658.0], [90.8, 658.0], [90.9, 659.0], [91.0, 660.0], [91.1, 660.0], [91.2, 661.0], [91.3, 662.0], [91.4, 663.0], [91.5, 664.0], [91.6, 665.0], [91.7, 666.0], [91.8, 666.0], [91.9, 667.0], [92.0, 669.0], [92.1, 670.0], [92.2, 671.0], [92.3, 671.0], [92.4, 673.0], [92.5, 674.0], [92.6, 675.0], [92.7, 676.0], [92.8, 676.0], [92.9, 678.0], [93.0, 679.0], [93.1, 680.0], [93.2, 681.0], [93.3, 683.0], [93.4, 684.0], [93.5, 685.0], [93.6, 686.0], [93.7, 687.0], [93.8, 688.0], [93.9, 689.0], [94.0, 690.0], [94.1, 691.0], [94.2, 692.0], [94.3, 693.0], [94.4, 694.0], [94.5, 695.0], [94.6, 697.0], [94.7, 698.0], [94.8, 699.0], [94.9, 700.0], [95.0, 701.0], [95.1, 703.0], [95.2, 704.0], [95.3, 706.0], [95.4, 707.0], [95.5, 709.0], [95.6, 713.0], [95.7, 715.0], [95.8, 719.0], [95.9, 722.0], [96.0, 724.0], [96.1, 727.0], [96.2, 730.0], [96.3, 734.0], [96.4, 736.0], [96.5, 738.0], [96.6, 741.0], [96.7, 743.0], [96.8, 745.0], [96.9, 748.0], [97.0, 751.0], [97.1, 754.0], [97.2, 756.0], [97.3, 759.0], [97.4, 761.0], [97.5, 765.0], [97.6, 767.0], [97.7, 770.0], [97.8, 775.0], [97.9, 781.0], [98.0, 790.0], [98.1, 799.0], [98.2, 807.0], [98.3, 816.0], [98.4, 826.0], [98.5, 835.0], [98.6, 848.0], [98.7, 864.0], [98.8, 1144.0], [98.9, 1198.0], [99.0, 1330.0], [99.1, 1492.0], [99.2, 1514.0], [99.3, 1660.0], [99.4, 1801.0], [99.5, 1884.0], [99.6, 1969.0], [99.7, 2073.0], [99.8, 2301.0], [99.9, 2447.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 3.0, "minX": 0.0, "maxY": 3878.0, "series": [{"data": [[0.0, 145.0], [600.0, 1581.0], [700.0, 443.0], [800.0, 79.0], [900.0, 5.0], [1000.0, 4.0], [1100.0, 18.0], [1200.0, 8.0], [1300.0, 10.0], [1400.0, 15.0], [1500.0, 19.0], [100.0, 294.0], [1600.0, 3.0], [1700.0, 10.0], [1800.0, 20.0], [1900.0, 10.0], [2000.0, 16.0], [2100.0, 6.0], [2200.0, 3.0], [2300.0, 8.0], [2400.0, 13.0], [2500.0, 3.0], [2600.0, 4.0], [200.0, 3878.0], [300.0, 3108.0], [400.0, 2007.0], [500.0, 1827.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 2600.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 113.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 9453.0, "series": [{"data": [[0.0, 9453.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 3971.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 113.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 45.49198372816471, "minX": 1.79684136E12, "maxY": 50.0, "series": [{"data": [[1.79684136E12, 45.49198372816471], [1.79684142E12, 50.0], [1.79684148E12, 49.40527343749999]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684148E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 79.18181818181817, "minX": 2.0, "maxY": 470.9565217391304, "series": [{"data": [[32.0, 430.45454545454544], [33.0, 396.4642857142858], [2.0, 342.5], [34.0, 295.00000000000006], [35.0, 360.0555555555556], [36.0, 180.9473684210526], [37.0, 236.03846153846155], [38.0, 331.69230769230774], [39.0, 424.63157894736844], [40.0, 356.40625], [41.0, 253.58823529411765], [42.0, 256.5757575757575], [43.0, 249.43243243243242], [44.0, 243.5769230769231], [45.0, 356.9333333333334], [46.0, 470.9565217391304], [47.0, 365.5384615384616], [48.0, 228.76744186046517], [49.0, 245.99999999999997], [50.0, 439.9023980815345], [5.0, 297.6666666666667], [6.0, 300.0], [7.0, 309.0], [8.0, 459.0], [9.0, 130.1818181818182], [10.0, 113.74999999999999], [11.0, 160.88888888888889], [12.0, 348.5], [13.0, 281.8333333333333], [14.0, 113.88888888888889], [15.0, 81.26666666666662], [16.0, 80.76744186046515], [17.0, 79.18181818181817], [18.0, 186.0], [19.0, 249.81818181818176], [20.0, 207.33333333333334], [21.0, 255.95238095238096], [22.0, 185.19230769230765], [23.0, 171.09090909090912], [24.0, 184.24], [25.0, 272.6428571428571], [26.0, 361.38095238095235], [27.0, 225.875], [28.0, 210.4848484848485], [29.0, 190.5806451612903], [30.0, 180.1515151515152], [31.0, 263.55555555555554]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.51835709536821, 424.8127354657605]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 6075.733333333334, "minX": 1.79684136E12, "maxY": 33720.96666666667, "series": [{"data": [[1.79684136E12, 19278.2], [1.79684142E12, 33720.96666666667], [1.79684148E12, 9447.666666666666]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79684136E12, 12397.7], [1.79684142E12, 21686.333333333332], [1.79684148E12, 6075.733333333334]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684148E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 400.06173725771623, "minX": 1.79684136E12, "maxY": 527.2661132812513, "series": [{"data": [[1.79684136E12, 400.06173725771623], [1.79684142E12, 410.2586867305073], [1.79684148E12, 527.2661132812513]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684148E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 400.0358937544877, "minX": 1.79684136E12, "maxY": 527.258300781251, "series": [{"data": [[1.79684136E12, 400.0358937544877], [1.79684142E12, 410.24965800273685], [1.79684148E12, 527.258300781251]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684148E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.0, "minX": 1.79684136E12, "maxY": 2.6436946637951615, "series": [{"data": [[1.79684136E12, 2.6436946637951615], [1.79684142E12, 1.8839945280437833], [1.79684148E12, 0.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684148E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 43.0, "minX": 1.79684136E12, "maxY": 2662.0, "series": [{"data": [[1.79684136E12, 1330.0], [1.79684142E12, 1198.0], [1.79684148E12, 2662.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79684136E12, 669.0], [1.79684142E12, 632.0], [1.79684148E12, 702.1000000000001]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79684136E12, 826.0], [1.79684142E12, 741.0], [1.79684148E12, 2403.22]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79684136E12, 742.0], [1.79684142E12, 671.0], [1.79684148E12, 1533.55]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79684136E12, 43.0], [1.79684142E12, 171.0], [1.79684148E12, 202.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79684136E12, 353.0], [1.79684142E12, 371.0], [1.79684148E12, 416.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684148E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 111.0, "minX": 14.0, "maxY": 2415.5, "series": [{"data": [[14.0, 2415.5], [19.0, 129.0], [25.0, 1519.0], [26.0, 2103.5], [28.0, 1144.5], [29.0, 1870.0], [53.0, 1500.0], [62.0, 722.5], [67.0, 779.0], [66.0, 730.0], [68.0, 670.0], [70.0, 615.5], [75.0, 111.0], [73.0, 610.5], [78.0, 606.5], [77.0, 646.0], [79.0, 590.0], [80.0, 574.0], [81.0, 616.5], [83.0, 526.0], [84.0, 594.0], [86.0, 462.0], [85.0, 576.0], [90.0, 602.0], [91.0, 551.0], [89.0, 548.0], [88.0, 527.0], [95.0, 666.5], [92.0, 580.5], [99.0, 367.5], [98.0, 583.5], [97.0, 567.5], [96.0, 524.5], [100.0, 313.5], [102.0, 576.0], [106.0, 465.5], [105.0, 442.0], [107.0, 556.0], [109.0, 422.0], [108.0, 441.0], [115.0, 356.5], [114.0, 366.5], [119.0, 418.0], [118.0, 328.5], [120.0, 338.5], [122.0, 277.0], [123.0, 431.0], [125.0, 350.0], [126.0, 361.5], [124.0, 397.0], [128.0, 378.0], [135.0, 342.0], [133.0, 309.0], [132.0, 464.5], [142.0, 294.0], [141.0, 352.0], [138.0, 349.5], [139.0, 367.0], [143.0, 315.0], [147.0, 259.5], [151.0, 264.0], [144.0, 272.0], [149.0, 328.5], [150.0, 276.0], [145.0, 350.0], [157.0, 280.5], [154.0, 274.5], [153.0, 308.0], [155.0, 286.0], [161.0, 303.0], [163.0, 291.0], [165.0, 291.0], [160.0, 241.5], [162.0, 347.5], [168.0, 285.5], [170.0, 261.0], [173.0, 245.0], [182.0, 241.0], [177.0, 257.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 182.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 111.0, "minX": 14.0, "maxY": 2415.5, "series": [{"data": [[14.0, 2415.5], [19.0, 129.0], [25.0, 1519.0], [26.0, 2103.5], [28.0, 1144.5], [29.0, 1870.0], [53.0, 1500.0], [62.0, 722.5], [67.0, 779.0], [66.0, 730.0], [68.0, 670.0], [70.0, 615.5], [75.0, 111.0], [73.0, 610.5], [78.0, 606.5], [77.0, 646.0], [79.0, 590.0], [80.0, 574.0], [81.0, 616.0], [83.0, 526.0], [84.0, 594.0], [86.0, 462.0], [85.0, 576.0], [90.0, 602.0], [91.0, 551.0], [89.0, 548.0], [88.0, 527.0], [95.0, 666.5], [92.0, 580.5], [99.0, 367.5], [98.0, 583.5], [97.0, 567.5], [96.0, 524.5], [100.0, 313.5], [102.0, 575.5], [106.0, 465.0], [105.0, 442.0], [107.0, 556.0], [109.0, 422.0], [108.0, 441.0], [115.0, 356.5], [114.0, 366.5], [119.0, 418.0], [118.0, 328.5], [120.0, 338.5], [122.0, 277.0], [123.0, 431.0], [125.0, 350.0], [126.0, 361.5], [124.0, 397.0], [128.0, 378.0], [135.0, 342.0], [133.0, 309.0], [132.0, 464.5], [142.0, 294.0], [141.0, 352.0], [138.0, 349.5], [139.0, 367.0], [143.0, 315.0], [147.0, 259.5], [151.0, 264.0], [144.0, 272.0], [149.0, 328.5], [150.0, 276.0], [145.0, 350.0], [157.0, 280.5], [154.0, 274.5], [153.0, 308.0], [155.0, 286.0], [161.0, 303.0], [163.0, 291.0], [165.0, 291.0], [160.0, 241.5], [162.0, 347.5], [168.0, 285.5], [170.0, 261.0], [173.0, 245.0], [182.0, 241.0], [177.0, 256.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 182.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 33.3, "minX": 1.79684136E12, "maxY": 121.83333333333333, "series": [{"data": [[1.79684136E12, 70.48333333333333], [1.79684142E12, 121.83333333333333], [1.79684148E12, 33.3]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684148E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 34.13333333333333, "minX": 1.79684136E12, "maxY": 121.83333333333333, "series": [{"data": [[1.79684136E12, 69.65], [1.79684142E12, 121.83333333333333], [1.79684148E12, 34.13333333333333]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684148E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 34.13333333333333, "minX": 1.79684136E12, "maxY": 121.83333333333333, "series": [{"data": [[1.79684136E12, 69.65], [1.79684142E12, 121.83333333333333], [1.79684148E12, 34.13333333333333]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684148E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 34.13333333333333, "minX": 1.79684136E12, "maxY": 121.83333333333333, "series": [{"data": [[1.79684136E12, 69.65], [1.79684142E12, 121.83333333333333], [1.79684148E12, 34.13333333333333]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684148E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

